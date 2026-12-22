export interface Env {
  ASSETS: Fetcher;
  EMAIL: SendEmail;
  FORMULAR_LIMIT: RateLimit;
  DB: D1Database;
  FOTOS: KVNamespace;
}
export const antwort = (daten: unknown, status = 200, kopf: HeadersInit = {}) =>
  Response.json(daten, { status, headers: { "Cache-Control": "no-store", ...kopf } });
export const gleicheHerkunft = (r: Request) => r.headers.get("Origin") === new URL(r.url).origin;
