"use client";

import React, { useEffect, useMemo, useState } from "react";
import { captureAttribution, type Attribution } from "@/lib/attribution";
import { getConsent, onConsentChange } from "@/lib/consent";
import { loadMetaPixel, revokeMetaPixel } from "@/lib/meta-pixel";
import {
  discardPendingLandingEvents,
  flushPendingLandingEvents,
  landingLog,
  newEventId,
  trackLandingEvent,
  trackLeadOnce,
} from "@/lib/landing-tracking";
import { CalInlineEmbed, type CalBookingData } from "@/components/landing/CalInlineEmbed";

// Uma vez por carregamento da página (o StrictMode do React roda efeitos 2x em dev).
let pageViewSent = false;
let viewContentSent = false;

/**
 * Liga o rastreamento da landing: origem (UTM/fbclid), consentimento → Pixel,
 * PageView e ViewContent (quando as provas entram na tela).
 */
export function LandingTracking({ proofsId = "provas" }: { proofsId?: string }) {
  useEffect(() => {
    captureAttribution();

    const applyConsent = (state: ReturnType<typeof getConsent>) => {
      if (state === "granted") {
        loadMetaPixel();
        flushPendingLandingEvents();
        landingLog("Pixel da Meta carregado após consentimento");
      } else if (state === "denied") {
        revokeMetaPixel();
        discardPendingLandingEvents();
      }
    };

    // Quem já aceitou antes: Pixel carrega antes do primeiro evento.
    if (getConsent() === "granted") loadMetaPixel();
    if (!pageViewSent) {
      pageViewSent = true;
      trackLandingEvent("PageView");
    }
    const unsubscribe = onConsentChange(applyConsent);

    let io: IntersectionObserver | undefined;
    const proofs = document.getElementById(proofsId);
    if (proofs && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && !viewContentSent) {
            viewContentSent = true;
            trackLandingEvent("ViewContent", { content_name: "provas_mike" });
            io?.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      io.observe(proofs);
    }

    return () => {
      unsubscribe();
      io?.disconnect();
    };
  }, [proofsId]);

  return null;
}

/** O único CTA da página: desce até a agenda. */
export function CtaToAgenda({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href="#agenda"
      className={className}
      onClick={() => {
        trackLeadOnce("cta_click");
        window.dispatchEvent(new Event("dendrix:load-cal"));
      }}
    >
      {children}
    </a>
  );
}

/** Agenda + evento Schedule. */
export function AgendaEmbed() {
  const [attribution, setAttribution] = useState<Attribution>({});
  const [dryRun, setDryRun] = useState(false);
  const [booked, setBooked] = useState<null | { dryRun: boolean }>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAttribution(captureAttribution());
    setDryRun(new URLSearchParams(window.location.search).get("cal_dry_run") === "1");
    setReady(true);
  }, []);

  // UTMs seguem para a reserva na Cal.com (ficam registradas no agendamento).
  const calConfig = useMemo(() => {
    const config: Record<string, string> = {};
    for (const [key, value] of Object.entries(attribution)) {
      if (!value) continue;
      if (key.startsWith("utm_")) config[key] = value;
      else config[`metadata[${key}]`] = value;
    }
    return config;
  }, [attribution]);

  const handleBooked = (data: CalBookingData, isDryRun: boolean) => {
    const eventID = data.uid ? `schedule.${data.uid}` : newEventId("schedule");
    trackLandingEvent(
      "Schedule",
      {
        booking_uid: data.uid,
        event_type_id: data.eventTypeId,
        ...(isDryRun ? { dry_run: true } : {}),
      },
      eventID
    );
    setBooked({ dryRun: isDryRun });
  };

  if (!ready) {
    return <div className="min-h-[420px] rounded-xl border border-dashed border-[#CBD5E1] bg-white" />;
  }

  return (
    <div>
      {dryRun && (
        <p className="mb-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Modo de teste da agenda (dry run): confirmar um horário não cria reunião.
        </p>
      )}
      {booked && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <strong className="font-semibold">Horário reservado.</strong> O convite com o link do Google Meet chega
          no e-mail que você informou.
          {booked.dryRun ? " (Teste: nenhuma reunião foi criada.)" : ""}
        </div>
      )}
      <CalInlineEmbed
        config={calConfig}
        dryRun={dryRun}
        onBooked={handleBooked}
        onInteract={() => trackLeadOnce("agenda_interaction")}
      />
    </div>
  );
}
