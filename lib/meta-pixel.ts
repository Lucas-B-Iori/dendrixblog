/**
 * Meta Pixel (o mesmo do quiz de diagnóstico).
 *
 * Nunca é carregado sem consentimento: quem chama `loadMetaPixel()` é a
 * landing, depois de `getConsent() === "granted"`. O ID é público por natureza
 * (aparece no código de qualquer página com Pixel); pode ser trocado por
 * NEXT_PUBLIC_META_PIXEL_ID.
 */

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1031192133035262";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let initialized = false;

/** Injeta o fbevents.js (snippet oficial) e inicializa o Pixel. Idempotente. */
export function loadMetaPixel(): boolean {
  if (typeof window === "undefined") return false;
  if (initialized) {
    window.fbq?.("consent", "grant");
    return true;
  }

  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue!.push(args);
    } as Fbq;
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    // Sem PageView automático quando a URL muda só no #âncora (o CTA desce até #agenda);
    // o PageView da landing é disparado por nós, uma vez, com eventID.
    (n as Fbq & { disablePushState?: boolean }).disablePushState = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.id = "meta-pixel-fbevents";
    document.head.appendChild(script);
  }

  window.fbq("consent", "grant");
  window.fbq("init", META_PIXEL_ID);
  initialized = true;
  return true;
}

export function isMetaPixelLoaded() {
  return initialized;
}

/** Se a pessoa recusar depois de ter aceitado, o Pixel para de enviar. */
export function revokeMetaPixel() {
  if (typeof window !== "undefined" && window.fbq) window.fbq("consent", "revoke");
}

export function fbqTrack(eventName: string, params: Record<string, unknown>, eventID: string) {
  if (typeof window === "undefined" || !window.fbq || !initialized) return;
  window.fbq("track", eventName, params, { eventID });
}
