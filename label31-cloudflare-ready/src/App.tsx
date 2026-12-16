import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CookieBanner } from "@/components/consent/CookieBanner";
import {
  applyConsent,
  readStoredConsent,
  writeStoredConsent,
  type ConsentState,
} from "@/lib/consent";
import { DatenschutzPage } from "@/pages/DatenschutzPage";
import { HomePage } from "@/pages/HomePage";
import { ImpressumPage } from "@/pages/ImpressumPage";

export function App() {
  const [consent, setConsent] = useState<ConsentState | null>(() =>
    readStoredConsent()
  );
  const [bannerOpen, setBannerOpen] = useState(false);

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
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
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

        <CookieBanner
          open={bannerOpen}
          onOpenChange={setBannerOpen}
          currentConsent={consent}
          onSaveConsent={handleSaveConsent}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
