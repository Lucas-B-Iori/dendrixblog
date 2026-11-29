/**
 * Consentimento de cookies de marketing (LGPD).
 *
 * Escopo (Fase 0, ver FASE0-NOTAS.md):
 * - "marketing" = Pixel da Meta. Só carrega depois de "Aceitar".
 * - O GA4 que já existe no site (G-CRTQ6G6YTX) continua como está, carregado
 *   para todos, e não depende desta escolha. Ele é citado na Política de
 *   Privacidade. Decidir se o GA4 também passa a pedir consentimento fica
 *   com o Lucas.
 *
 * A escolha fica no localStorage do navegador. Se o navegador bloquear o
 * armazenamento (aba anônima, por exemplo), ela vale só enquanto a página
 * estiver aberta.
 */

export type ConsentState = "granted" | "denied" | "unset";

const STORAGE_KEY = "dendrix-consent-v1";
const CHANGE_EVENT = "dendrix:consent-change";

let memoryFallback: ConsentState = "unset";

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryFallback;
    const parsed = JSON.parse(raw) as { marketing?: boolean };
    if (parsed?.marketing === true) return "granted";
    if (parsed?.marketing === false) return "denied";
    return "unset";
  } catch {
    return memoryFallback;
  }
}

export function setConsent(granted: boolean) {
  if (typeof window === "undefined") return;
  const state: ConsentState = granted ? "granted" : "denied";
  memoryFallback = state;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ marketing: granted, version: 1, updated_at: new Date().toISOString() })
    );
  } catch {
    // armazenamento bloqueado: segue só em memória
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CHANGE_EVENT, { detail: state }));
}

export function resetConsent() {
  if (typeof window === "undefined") return;
  memoryFallback = "unset";
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignora
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CHANGE_EVENT, { detail: "unset" }));
}

export function onConsentChange(callback: (state: ConsentState) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => callback((e as CustomEvent<ConsentState>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}
