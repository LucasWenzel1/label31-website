import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { ConsentState } from "@/lib/consent";

interface CookieBannerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentConsent: ConsentState | null;
  onSaveConsent: (analytics: boolean, marketing: boolean) => void;
}

export function CookieBanner({
  open,
  onOpenChange,
  currentConsent,
  onSaveConsent,
}: CookieBannerProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (open) {
      setAnalytics(Boolean(currentConsent?.analytics));
      setMarketing(Boolean(currentConsent?.marketing));
      setShowSettings(false);
    }
  }, [open, currentConsent]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideCloseButton aria-label="Cookie-Einstellungen">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stamp">
            Datenschutz
          </span>
          <DialogTitle className="mt-2">Kurz zu Cookies</DialogTitle>
          <DialogDescription className="mt-2.5 text-sm leading-relaxed text-fog">
            Wir nutzen Cookies für Statistik (Google Analytics) und Marketing
            (Meta Pixel), für bessere Events. Du entscheidest, ändern kannst du
            es jederzeit im Footer. Mehr in der{" "}
            <Link
              to="/datenschutz"
              onClick={() => onOpenChange(false)}
              className="text-bone underline underline-offset-4 hover:text-stamp"
            >
              Datenschutzerklärung
            </Link>
            .
          </DialogDescription>
        </div>

        {showSettings && (
          <div className="grid gap-3 border-t border-line pt-3">
            <div className="flex min-h-[44px] items-center justify-between gap-4 border-b border-line pb-2.5">
              <div>
                <Label htmlFor="consent-necessary" className="text-bone">
                  Notwendig
                </Label>
                <p className="m-0 mt-0.5 text-xs text-fog">
                  Speicherung deiner Cookie-Auswahl (l31_consent).
                </p>
              </div>
              <Switch id="consent-necessary" checked disabled />
            </div>

            <div className="flex min-h-[44px] items-center justify-between gap-4 border-b border-line pb-2.5">
              <div>
                <Label htmlFor="consent-analytics" className="text-bone">
                  Statistik
                </Label>
                <p className="m-0 mt-0.5 text-xs text-fog">
                  Google Analytics 4 über Google Tag Manager.
                </p>
              </div>
              <Switch
                id="consent-analytics"
                checked={analytics}
                onCheckedChange={setAnalytics}
              />
            </div>

            <div className="flex min-h-[44px] items-center justify-between gap-4 pb-1">
              <div>
                <Label htmlFor="consent-marketing" className="text-bone">
                  Marketing
                </Label>
                <p className="m-0 mt-0.5 text-xs text-fog">
                  Meta-Pixel über Google Tag Manager.
                </p>
              </div>
              <Switch
                id="consent-marketing"
                checked={marketing}
                onCheckedChange={setMarketing}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="solid"
            onClick={() => onSaveConsent(false, false)}
            className="w-full"
          >
            Nur notwendige
          </Button>

          <Button
            type="button"
            variant="chrome"
            onClick={() => onSaveConsent(true, true)}
            className="w-full"
          >
            Alle akzeptieren
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              if (showSettings) {
                onSaveConsent(analytics, marketing);
              } else {
                setShowSettings(true);
              }
            }}
            className="sm:col-span-2"
          >
            {showSettings ? "Auswahl speichern" : "Einstellungen"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
