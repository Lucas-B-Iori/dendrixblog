"use client";

import React, { useEffect, useState } from "react";
import { getConsent, onConsentChange, resetConsent, setConsent, type ConsentState } from "@/lib/consent";

/** Estado do consentimento, sincronizado entre componentes. "loading" até montar no navegador. */
export function useConsent(): ConsentState | "loading" {
  const [state, setState] = useState<ConsentState | "loading">("loading");
  useEffect(() => {
    setState(getConsent());
    return onConsentChange(setState);
  }, []);
  return state;
}

/**
 * Aviso de cookies simples (aceitar/recusar, com o mesmo peso visual).
 * Reutilizável: hoje é montado só na landing de campanha, que é a única
 * página com o Pixel da Meta.
 */
export function CookieConsentBanner({ privacyHref = "/privacidade/" }: { privacyHref?: string }) {
  const state = useConsent();
  if (state !== "unset") return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:pb-6 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-xl rounded-xl border border-[#E2E8F0] bg-white p-4 text-[#0F172A] shadow-[0_8px_30px_rgba(15,23,42,0.12)]">
        <p className="text-[13px] leading-relaxed text-[#334155]">
          Com a sua permissão, usamos o Pixel da Meta para medir os anúncios que trazem visitas a esta página.
          Você pode recusar sem prejuízo para a agenda.{" "}
          <a
            href={privacyHref}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 text-[#0F2B48]"
          >
            Política de privacidade
          </a>
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setConsent(false)}
            className="h-10 rounded-lg border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B48]"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => setConsent(true)}
            className="h-10 rounded-lg border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2B48]"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}

/** Controle para rever a escolha (usado na Política de Privacidade). */
export function ConsentControls() {
  const state = useConsent();
  const label =
    state === "granted"
      ? "Você aceitou o Pixel da Meta neste navegador."
      : state === "denied"
        ? "Você recusou o Pixel da Meta neste navegador."
        : "Você ainda não escolheu neste navegador.";

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4 text-sm">
      <p className="text-[var(--text-secondary)]">{state === "loading" ? "…" : label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setConsent(true)}
          className="rounded-lg border border-[var(--border-strong)] px-3 py-1.5 font-medium hover:opacity-80"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => setConsent(false)}
          className="rounded-lg border border-[var(--border-strong)] px-3 py-1.5 font-medium hover:opacity-80"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => resetConsent()}
          className="rounded-lg px-3 py-1.5 text-[var(--text-tertiary)] underline underline-offset-2 hover:opacity-80"
        >
          Limpar escolha
        </button>
      </div>
    </div>
  );
}
