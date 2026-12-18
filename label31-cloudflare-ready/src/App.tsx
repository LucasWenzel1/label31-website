import { Suspense, lazy } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";

declare global {
  interface Window {
    zaraz?: { showConsentModal?: () => void };
  }
}

const ImpressumPage = lazy(() =>
  import("@/pages/ImpressumPage").then((m) => ({ default: m.ImpressumPage }))
);
const DatenschutzPage = lazy(() =>
  import("@/pages/DatenschutzPage").then((m) => ({
    default: m.DatenschutzPage,
  }))
);

/**
 * Öffnet den Cookie-Banner von Cloudflare Zaraz erneut (Link „Cookie-Einstellungen").
 * Der Banner selbst und die Einwilligung werden komplett von Zaraz verwaltet.
 */
const openCookieSettings = () => {
  window.zaraz?.showConsentModal?.();
};

export function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route
                path="/"
                element={<HomePage onOpenCookieSettings={openCookieSettings} />}
              />
              <Route
                path="/impressum"
                element={
                  <ImpressumPage onOpenCookieSettings={openCookieSettings} />
                }
              />
              <Route
                path="/datenschutz"
                element={
                  <DatenschutzPage onOpenCookieSettings={openCookieSettings} />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
