import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LEGAL_META } from "@/data/legal";
import { SITE_CONFIG } from "@/lib/config";

interface LegalLayoutProps {
  title: string;
  footerLinkTo: string;
  footerLinkLabel: string;
  onOpenCookieSettings: () => void;
  children: React.ReactNode;
}

export function LegalLayout({
  title,
  footerLinkTo,
  footerLinkLabel,
  onOpenCookieSettings,
  children,
}: LegalLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main className="mx-auto max-w-[860px] px-5 pb-16 pt-7 text-bone">
      <div className="mb-[clamp(40px,8vw,90px)] flex items-center justify-between gap-4 border-b border-line pb-7 font-mono text-xs uppercase tracking-[0.12em]">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center font-semibold text-bone transition-colors hover:text-stamp"
        >
          {SITE_CONFIG.brandName}
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center text-stamp transition-colors hover:text-bone"
        >
          ← Zur Startseite
        </Link>
      </div>

      <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fog">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-stamp" />
        <span>{LEGAL_META.stand}</span>
      </div>

      <h1 className="mb-[clamp(36px,6vw,70px)] mt-3.5 font-display text-[clamp(56px,15vw,140px)] font-black uppercase leading-[0.85] text-bone">
        {title}
      </h1>

      <article className="space-y-4 text-base leading-[1.65] text-fog [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_a]:[overflow-wrap:anywhere] [&_a:hover]:text-stamp [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-[clamp(26px,4.4vw,38px)] [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-bone [&_li]:mb-1.5 [&_p]:max-w-[68ch] [&_strong]:text-bone [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </article>

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-fog">
        <span>{LEGAL_META.copyright}</span>
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="min-h-[44px] uppercase text-fog transition-colors hover:text-bone"
          >
            Cookie-Einstellungen
          </button>
          <Link
            to={footerLinkTo}
            className="inline-flex min-h-[44px] items-center text-stamp transition-colors hover:text-bone"
          >
            {footerLinkLabel}
          </Link>
        </div>
      </footer>
    </main>
  );
}
