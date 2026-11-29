/**
 * Origem da visita (UTMs e fbclid) para os eventos da landing de campanha.
 *
 * Lê `utm_*` e `fbclid` da URL na chegada e guarda no sessionStorage, para
 * que continuem disponíveis mesmo depois de a pessoa rolar a página e
 * agendar. Uma nova chegada com parâmetros substitui a anterior.
 */

const STORAGE_KEY = "dendrix-attribution-v1";

export const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_PARAMS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

export function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {};
  for (const key of ATTRIBUTION_PARAMS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 250);
  }
  if (Object.keys(fromUrl).length === 0) return readAttribution();
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // sessionStorage bloqueado: usa só o valor atual
  }
  return fromUrl;
}
