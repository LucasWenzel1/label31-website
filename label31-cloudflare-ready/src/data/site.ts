import { SITE_CONFIG } from "@/lib/config";

export interface NavItem {
  label: string;
  href: string;
}

export interface ManifestSlide {
  caption: string;
  imageUrl: string;
  alt: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dates", href: "#dates" },
  { label: "Community", href: "#community" },
  { label: "Formate", href: "#formate" },
  { label: "Kontakt", href: "#kontakt" },
];

export const HERO_DATA = {
  eyebrow: "DA · 64287",
  subtitle:
    "Events, Artists und Culture, kuratiert in neuen Räumen. LABEL.31 verbindet Musik, Menschen und Orte. Aus Darmstadt.",
  ctaLabel: "Nächste Dates",
  ctaHref: "#dates",
  videoUrl: "/media/hero-aftermovie.mp4",
  posterUrl: "/media/hero-poster.webp",
} as const;

export const TICKER_ITEMS: string[] = [
  "HomeSession",
  "Face 2 Face",
  "Takeover",
  "Offlocations",
  "Daydrinking",
  "Electronic Music Collective",
  "Darmstadt",
];

export const MANIFEST_DATA = {
  eyebrow: "Wer wir sind",
  text: "LABEL.31 ist mehr als ein Event. Wir bringen elektronische Musik in Räume, die man so nicht erwartet. Jedes Format hat seinen eigenen Charakter. Alle haben denselben Anspruch: Nächte, die man nicht vergisst.",
  slides: [
    {
      caption: "01 / Offlocation",
      imageUrl: "/images/formats/offlocation-lulu.jpg",
      alt: "LABEL.31 Offlocation",
    },
    {
      caption: "02 / HomeSession",
      imageUrl: "/images/formats/homesession-crowd.jpg",
      alt: "LABEL.31 HomeSession",
    },
    {
      caption: "03 / Daydrinking @ Zino's",
      imageUrl: "/images/gallery/zinos-spritz-bottles.jpg",
      alt: "Daydrinking bei Zino's",
    },
  ] satisfies ManifestSlide[],
  stats: [
    {
      value: 1200,
      suffix: "+",
      description:
        "Gäste im alten Galeria Kaufhof in Mainz, zusammen mit unserem Partner Motion.",
    },
    {
      value: 6,
      description:
        "Formate, von der HomeSession bis zum Daydrinking mit regionalen Partnern.",
    },
  ] satisfies StatItem[],
} as const;

export const COMMUNITY_DATA = {
  eyebrow: "Community",
  titleLines: ["Ihr seid", "die Bewegung"],
  text: "LABEL.31 gibt es, weil ihr kommt. Jede Nacht, jedes Foto, jeder Moment auf dem Floor gehört euch. Markiert uns auf Instagram, wir teilen eure Momente.",
  ctaLabel: "Teil der Bewegung werden",
  ctaUrl: SITE_CONFIG.instagramUrl,
} as const;

export const EVENTS_HEADER = {
  eyebrow: "Nächste Dates",
  titleLines: ["On the", "Calendar"],
  note: "Alle Infos zuerst auf Instagram",
  emptyMessage:
    "Aktuell stehen keine neuen Termine fest. Alle kommenden Dates erfährst du zuerst auf Instagram.",
} as const;

export const FORMATS_HEADER = {
  eyebrow: "Formate",
  titleLines: ["Six ways", "to lose the night"],
  endHeadline: ["Your", "format", "next?"],
  endCtaLabel: "Kooperation anfragen",
  endCtaHref: "#kontakt",
} as const;

export const STATEMENT_BREAK = {
  imageUrl: "/images/formats/dj-smoke-break.jpg",
  lineOne: "All day",
  lineTwo: "All night",
} as const;

export const ARTISTS_HEADER = {
  eyebrow: "Artists & Residents",
  titleLines: ["The sound", "of the crew"],
  intro:
    "Das musikalische Fundament jeder HomeSession, jedes Daydrinking und jedes anderen Events. Tippen für Bio und Sets.",
} as const;

export const MERCH_TEASER = {
  eyebrow: "Merch",
  title: "LABEL.31 Shop",
  badge: "Shopify · Coming Soon",
  description:
    "Unser eigener Merch-Bereich befindet sich im Aufbau und wird zukünftig über Shopify angebunden. Sobald die ersten Teile verfügbar sind, teilen wir den Link zuerst auf Instagram.",
  ctaLabel: "Updates auf Instagram",
  ctaUrl: SITE_CONFIG.instagramUrl,
} as const;

export const CONTACT_DATA = {
  eyebrow: "Booking · Presse · Kooperation",
  titleLines: ["Let's make", "a night"],
  lead: "Fragen, Buchungen, Kooperationsanfragen oder einfach Hallo sagen. Wir melden uns so schnell wie möglich.",
  instagramSubtitle: "Alle Dates zuerst dort →",
  formKicker: "Schreib uns",
  formTitle: "Booking, Presse oder einfach Hallo?",
  topics: [
    "Allgemeine Anfrage",
    "Booking",
    "Presse",
    "Kooperation",
  ],
  successMessage:
    "Danke! Deine Nachricht ist bei uns eingegangen. Wir melden uns so schnell wie möglich bei dir.",
} as const;

export const OUTRO_TEXT = "See you on the dancefloor";

export const FOOTER_DATA = {
  copyright: "© 2026 LABEL.31",
  brandName: SITE_CONFIG.brandName,
  tagline: SITE_CONFIG.tagline,
  instagramLabel: `Instagram ${SITE_CONFIG.instagramHandle} ↗`,
  instagramUrl: SITE_CONFIG.instagramUrl,
} as const;
