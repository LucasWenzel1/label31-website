import { Suspense, lazy, useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import {
  applyConsent,
  readStoredConsent,
  writeStoredConsent,
  type ConsentState,
} from "@/lib/consent";
import { HomePage } from "@/pages/HomePage";

const CookieBanner = lazy(() =>
  import("@/components/consent/CookieBanner").then((m) => ({
    default: m.CookieBanner,
  }))
);
const ImpressumPage = lazy(() =>
  import("@/pages/ImpressumPage").then((m) => ({ default: m.ImpressumPage }))
);
const DatenschutzPage = lazy(() =>
  import("@/pages/DatenschutzPage").then((m) => ({
    default: m.DatenschutzPage,
  }))
);

export function App() {
  const [consent, setConsent] = useState<ConsentState | null>(() =>
    readStoredConsent()
  );
  const [bannerOpen, setBannerOpen] = useState(false);
  const [bannerMounted, setBannerMounted] = useState(false);

  useEffect(() => {
    if (bannerOpen) setBannerMounted(true);
  }, [bannerOpen]);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      applyConsent(stored);
      return;
    }

    const timer = window.setTimeout(() => {
      setBannerOpen(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  const handleSaveConsent = (analytics: boolean, marketing: boolean) => {
    const next = writeStoredConsent(analytics, marketing);
    setConsent(next);
    applyConsent(next);
    setBannerOpen(false);
  };

  return (
    <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={null}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage onOpenCookieSettings={() => setBannerOpen(true)} />
            }
          />
          <Route
            path="/impressum"
            element={
              <ImpressumPage onOpenCookieSettings={() => setBannerOpen(true)} />
            }
          />
          <Route
            path="/datenschutz"
            element={
              <DatenschutzPage
                onOpenCookieSettings={() => setBannerOpen(true)}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {bannerMounted && (
          <CookieBanner
            open={bannerOpen}
            onOpenChange={setBannerOpen}
            currentConsent={consent}
            onSaveConsent={handleSaveConsent}
          />
        )}
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
    </LazyMotion>
  );
}

export default App;
