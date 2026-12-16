import { CONSENT_STORAGE_KEY, GTM_ID } from "@/lib/config";

export interface ConsentState {
  /** Always true (technically required) */
  necessary: true;
  /** Statistik (Google Analytics 4 via GTM) */
  analytics: boolean;
  /** Marketing (Meta Pixel via GTM) */
  marketing: boolean;
  version: number;
  timestamp: number;
}

interface StoredConsentRaw {
  a?: boolean;
  m?: boolean;
  v?: number;
  t?: number;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __l31GtmLoaded?: boolean;
  }
}

export function readStoredConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsentRaw;
    if (typeof parsed !== "object" || parsed === null) return null;
    return {
      necessary: true,
      analytics: Boolean(parsed.a),
      marketing: Boolean(parsed.m),
      version: parsed.v ?? 1,
      timestamp: parsed.t ?? Date.now(),
    };
  } catch {
    return null;
  }
}

export function writeStoredConsent(analytics: boolean, marketing: boolean): ConsentState {
  const state: ConsentState = {
    necessary: true,
    analytics,
    marketing,
    version: 1,
    timestamp: Date.now(),
  };

  try {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        a: state.analytics,
        m: state.marketing,
        v: state.version,
        t: state.timestamp,
      })
    );
  } catch {
    // Ignore storage quota / private mode failures
  }

  return state;
}

/**
 * Updates Google Consent Mode v2 and injects GTM ONLY if at least one
 * optional category was granted AND a real GTM container ID is configured.
 */
export function applyConsent(state: ConsentState): void {
  const analyticsGrant = state.analytics ? "granted" : "denied";
  const marketingGrant = state.marketing ? "granted" : "denied";

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: analyticsGrant,
      ad_storage: marketingGrant,
      ad_user_data: marketingGrant,
      ad_personalization: marketingGrant,
    });
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "l31_consent",
    consent_analytics: state.analytics,
    consent_marketing: state.marketing,
  });

  if (state.analytics || state.marketing) {
    loadGtmIfConfigured();
  }
}

function loadGtmIfConfigured(): void {
  if (typeof document === "undefined") return;
  if (window.__l31GtmLoaded) return;
  if (!GTM_ID || GTM_ID === "GTM-XXXXXXX") {
    // Placeholder configured: skip network fetch to avoid 404 console errors.
    return;
  }

  window.__l31GtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(script);
}
