/**
 * Eventos da landing de campanha (/mike), enviados para a Meta e espelhados no GA4.
 *
 * | Meta (padrão) | Quando dispara                                       | GA4 (espelho)       |
 * |---------------|------------------------------------------------------|---------------------|
 * | PageView      | página carregou                                      | page_view já nativo |
 * | ViewContent   | rolou até as provas (#provas)                         | lp_view_proofs      |
 * | Lead          | clicou no CTA ou começou a mexer na agenda (1x)       | lp_start_booking    |
 * | Schedule      | Cal.com `bookingSuccessfulV2` (ou o dry run)          | generate_lead       |
 *
 * Regras:
 * - Cada evento leva um `eventID` único (no Schedule, `schedule.<uid da reserva>`),
 *   pronto para deduplicar com a API de Conversões na fase 2.
 * - Todos levam `utm_*`/`fbclid` guardados na chegada (lib/attribution.ts).
 * - Meta só recebe com consentimento. Antes da escolha, os eventos ficam numa
 *   fila em memória (só desta página) e saem ao "Aceitar"; ao "Recusar", a fila
 *   é descartada.
 * - GA4 segue a regra que o site já tem (não depende do aviso; em dev só loga).
 * - Para ver os eventos no console em produção: abrir a página com `?debug_tracking=1`.
 */

import { readAttribution } from "@/lib/attribution";
import { getConsent } from "@/lib/consent";
import { fbqTrack, isMetaPixelLoaded } from "@/lib/meta-pixel";
import { trackEvent } from "@/lib/analytics";

export type LandingEvent = "PageView" | "ViewContent" | "Lead" | "Schedule";

const GA4_MIRROR: Record<LandingEvent, string | null> = {
  PageView: null, // o gtag('config') do layout já registra o page_view
  ViewContent: "lp_view_proofs",
  Lead: "lp_start_booking",
  Schedule: "generate_lead",
};

type Pending = { name: LandingEvent; params: Record<string, unknown>; eventID: string };
let pending: Pending[] = [];

export function newEventId(prefix: string): string {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  return `${prefix.toLowerCase()}.${Date.now()}.${rand}`;
}

function debugEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV !== "production") return true;
  try {
    if (new URLSearchParams(window.location.search).get("debug_tracking") === "1") {
      window.sessionStorage.setItem("dendrix-debug-tracking", "1");
    }
    return window.sessionStorage.getItem("dendrix-debug-tracking") === "1";
  } catch {
    return false;
  }
}

function log(message: string, data?: unknown) {
  if (debugEnabled()) console.info(`[Dendrix LP] ${message}`, data ?? "");
}

export function trackLandingEvent(
  name: LandingEvent,
  extra: Record<string, unknown> = {},
  eventID: string = newEventId(name)
) {
  if (typeof window === "undefined") return;

  const params: Record<string, unknown> = {
    landing: "mike",
    ...readAttribution(),
    ...extra,
  };

  const gaName = GA4_MIRROR[name];
  if (gaName) {
    trackEvent(gaName, {
      ...params,
      meta_event_id: eventID,
      ...(name === "Schedule" ? { source: "cal_embed", context: "lp_mike" } : {}),
    });
  }

  const consent = getConsent();
  if (consent === "granted" && isMetaPixelLoaded()) {
    fbqTrack(name, params, eventID);
    log(`Meta ${name} enviado`, { eventID, params });
  } else if (consent === "unset") {
    pending.push({ name, params, eventID });
    log(`Meta ${name} na fila (aguardando consentimento)`, { eventID });
  } else {
    log(`Meta ${name} não enviado (consentimento: ${consent})`, { eventID });
  }
}

/** Chamar logo depois de `loadMetaPixel()` quando a pessoa aceitar. */
export function flushPendingLandingEvents() {
  const queue = pending;
  pending = [];
  for (const item of queue) {
    fbqTrack(item.name, item.params, item.eventID);
    log(`Meta ${item.name} enviado (da fila)`, { eventID: item.eventID, params: item.params });
  }
}

export function discardPendingLandingEvents() {
  if (pending.length) log(`${pending.length} evento(s) da Meta descartado(s) após recusa`);
  pending = [];
}

let leadSent = false;
/** Lead conta uma vez por visita à página: o primeiro entre clicar no CTA e mexer na agenda. */
export function trackLeadOnce(trigger: "cta_click" | "agenda_interaction") {
  if (leadSent) return;
  leadSent = true;
  trackLandingEvent("Lead", { trigger });
}

export { log as landingLog };
