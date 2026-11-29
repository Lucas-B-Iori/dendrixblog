"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Agenda Cal.com embutida com o script oficial (embed.js), não um iframe solto:
 * só assim a página recebe o aviso `bookingSuccessfulV2` e mede "agendou".
 *
 * - Namespace fixo: "diagnostico" (Cal.ns.diagnostico).
 * - O script só é baixado quando a agenda chega perto da tela (página leve).
 * - A altura do iframe acompanha o conteúdo (sem rolagem dentro da rolagem).
 *
 * Modo de teste (não cria reunião): abrir a landing com `?cal_dry_run=1`.
 * O parâmetro vira `cal.isBookingDryRun=true` na agenda; ao confirmar um
 * horário, a Cal.com dispara `dryRunBookingSuccessfulV2` (sem `uid`) em vez de
 * `bookingSuccessfulV2`. Ver FASE0-NOTAS.md.
 */

export const CAL_NAMESPACE = "diagnostico";
export const CAL_LINK = process.env.NEXT_PUBLIC_LP_CAL_LINK || "lucas-iori-ve0qhy/diagnostico";
const CAL_EMBED_SCRIPT = "https://app.cal.com/embed/embed.js";
const CAL_ORIGIN = "https://cal.com";

export interface CalBookingData {
  uid?: string;
  title?: string;
  startTime?: string;
  endTime?: string;
  eventTypeId?: number;
  status?: string;
  [key: string]: unknown;
}

type CalApi = ((...args: unknown[]) => void) & {
  ns: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
  loaded?: boolean;
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

/** Snippet oficial do Cal.com, reescrito em TypeScript. */
function installCalLoader() {
  if (window.Cal) return;
  const push = (api: { q: unknown[] }, args: unknown) => api.q.push(args);
  const cal = function (...args: unknown[]) {
    const self = window.Cal as CalApi & { q: unknown[] };
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      const script = document.createElement("script");
      script.src = CAL_EMBED_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = function (...apiArgs: unknown[]) {
        push(api as unknown as { q: unknown[] }, apiArgs);
      } as unknown as { q: unknown[] } & ((...a: unknown[]) => void);
      api.q = api.q || [];
      const namespace = args[1];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self, ["initNamespace", namespace]);
      } else {
        push(self, args);
      }
      return;
    }
    push(self, args);
  } as unknown as CalApi;
  window.Cal = cal;
}

let calStarted = false;

interface CalInlineEmbedProps {
  /** Parâmetros extras repassados à agenda (UTMs etc.). */
  config?: Record<string, string>;
  dryRun?: boolean;
  onBooked: (data: CalBookingData, isDryRun: boolean) => void;
  onInteract: () => void;
}

export function CalInlineEmbed({ config = {}, dryRun = false, onBooked, onInteract }: CalInlineEmbedProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const handlers = useRef({ onBooked, onInteract });
  handlers.current = { onBooked, onInteract };
  const configRef = useRef({ config, dryRun });

  // Carrega a agenda só quando ela se aproxima da tela.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const start = () => {
      if (calStarted) return;
      calStarted = true;
      setStatus("loading");
      installCalLoader();
      const Cal = window.Cal!;
      const { config: extra, dryRun: isDry } = configRef.current;

      Cal("init", CAL_NAMESPACE, { origin: CAL_ORIGIN });
      const ns = Cal.ns[CAL_NAMESPACE];
      ns("inline", {
        elementOrSelector: "#cal-inline-diagnostico",
        calLink: CAL_LINK,
        config: {
          layout: "month_view",
          theme: "light",
          ...extra,
          ...(isDry ? { "cal.isBookingDryRun": "true" } : {}),
        },
      });
      ns("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: { light: { "cal-brand": "#0F2B48" }, dark: { "cal-brand": "#0F2B48" } },
      });
      ns("on", { action: "linkReady", callback: () => setStatus("ready") });
      ns("on", { action: "linkFailed", callback: () => setStatus("failed") });
      ns("on", {
        action: "bookingSuccessfulV2",
        callback: (e: CustomEvent<{ data: CalBookingData }>) => handlers.current.onBooked(e.detail?.data ?? {}, false),
      });
      ns("on", {
        action: "dryRunBookingSuccessfulV2",
        callback: (e: CustomEvent<{ data: CalBookingData }>) => handlers.current.onBooked(e.detail?.data ?? {}, true),
      });
    };

    if (!("IntersectionObserver" in window)) {
      start();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    // O CTA também pede a agenda (evento disparado pela landing).
    const onRequest = () => start();
    window.addEventListener("dendrix:load-cal", onRequest);
    return () => {
      io.disconnect();
      window.removeEventListener("dendrix:load-cal", onRequest);
    };
  }, []);

  // Clique dentro do iframe da agenda = a janela perde o foco para o iframe.
  useEffect(() => {
    const onBlur = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        if (active instanceof HTMLIFrameElement && wrapperRef.current?.contains(active)) {
          handlers.current.onInteract();
        }
      }, 0);
    };
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, []);

  return (
    <div ref={wrapperRef} className={status === "ready" ? "relative" : "relative min-h-[420px]"}>
      {status !== "ready" && status !== "failed" && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-white text-sm text-[#64748B]"
          aria-live="polite"
        >
          Carregando a agenda…
        </div>
      )}
      {status === "failed" && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 text-sm text-[#334155]" role="alert">
          A agenda não carregou.{" "}
          <a
            href={`https://cal.com/${CAL_LINK}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F2B48] underline underline-offset-2"
          >
            Abrir a agenda em outra aba
          </a>
          .
        </div>
      )}
      <div id="cal-inline-diagnostico" className="w-full" />
    </div>
  );
}
