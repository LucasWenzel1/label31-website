import { Link } from "react-router-dom";
import { BrandEmblem } from "@/components/brand/BrandLogo";
import { FOOTER_DATA } from "@/data/site";

interface FooterProps {
  onOpenCookieSettings: () => void;
}

export function Footer({ onOpenCookieSettings }: FooterProps) {
  return (
    <footer className="overflow-hidden border-t border-line bg-ink px-gutter pb-8 pt-[clamp(48px,7vw,90px)]">
      <div className="mb-8 flex items-center gap-4 text-bone">
        <BrandEmblem chromeGradient className="h-[52px] w-[52px]" />
        <div>
          <span className="mb-1.5 block font-display text-[32px] font-black leading-[0.9] tracking-[0.02em]">
            {FOOTER_DATA.brandName}
          </span>
          <span className="text-[13px] text-fog">{FOOTER_DATA.tagline}</span>
        </div>
      </div>

      <div className="grid gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-fog md:flex md:flex-wrap md:items-center md:justify-between md:gap-6">
        <span className="order-2 mt-2 font-sans text-[13px] normal-case tracking-normal md:order-1 md:mt-0">
          {FOOTER_DATA.copyright}
        </span>

        <nav
          aria-label="Rechtliches und Navigation"
          className="order-1 grid grid-cols-2 border-t border-line md:order-2 md:flex md:flex-wrap md:items-center md:gap-6 md:border-t-0"
        >
          <a
            href={FOOTER_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex min-h-[56px] items-center border-b border-line text-bone transition-colors hover:text-stamp md:col-span-1 md:min-h-[44px] md:border-b-0 md:text-fog md:hover:text-bone"
          >
            {FOOTER_DATA.instagramLabel}
          </a>

          <Link
            to="/impressum"
            className="flex min-h-[52px] items-center border-b border-r border-line pr-3 transition-colors hover:text-bone md:min-h-[44px] md:border-0 md:pr-0"
          >
            Impressum
          </Link>

          <Link
            to="/datenschutz"
            className="flex min-h-[52px] items-center border-b border-line pl-3 transition-colors hover:text-bone md:min-h-[44px] md:border-0 md:pl-0"
          >
            Datenschutz
          </Link>

          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="flex min-h-[52px] items-center border-b border-r border-line pr-3 text-left uppercase transition-colors hover:text-bone md:min-h-[44px] md:border-0 md:pr-0"
          >
            Cookie-Einstellungen
          </button>

          <a
            href="#top"
            className="flex min-h-[52px] items-center border-b border-line pl-3 transition-colors hover:text-bone md:min-h-[44px] md:border-0 md:pl-0"
          >
            Nach oben ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}
