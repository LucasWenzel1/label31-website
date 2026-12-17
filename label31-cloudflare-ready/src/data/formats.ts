export interface FormatItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  accentColor: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  posterUrl?: string;
  alt: string;
}

export const FORMATS: FormatItem[] = [
  {
    id: "homesession",
    name: "HomeSession",
    tagline: "The Project X Myth.",
    description:
      "Das Gefühl einer legendären Houseparty, nur größer. Selbstorganisiert, nah, intensiv und zu 100 % für die Community gebaut. Zwei Special Floors, von deepen Party-Classics bis treibendem Techno.",
    accentColor: "var(--accent-homesession-text)",
    mediaType: "image",
    mediaUrl: "/images/formats/homesession-crowd.jpg",
    alt: "Volle HomeSession mit LABEL.31-Logo über dem Floor",
  },
  {
    id: "face-2-face",
    name: "Face 2 Face",
    tagline: "Full Circle Energy.",
    description:
      "Keine Bühne, keine Distanz. Die Crowd steht im 360°-Kreis um die Booth, zwei DJs im VS gegenüber. Auge in Auge, Track für Track.",
    accentColor: "var(--accent-face2face)",
    mediaType: "video",
    mediaUrl: "/media/format-face2face.mp4",
    posterUrl: "/images/formats/face2face-poster.webp",
    alt: "Face 2 Face 360-Grad DJ-Booth",
  },
  {
    id: "takeover",
    name: "Takeover",
    tagline: "We take the room.",
    description:
      "Wir übernehmen bestehende Clubs und Locations mit unserer Crew, unserem Sound und unserer Produktion. Ein Abend, komplett im LABEL.31-Look.",
    accentColor: "var(--accent-takeover)",
    mediaType: "image",
    mediaUrl: "/images/formats/takeover-stage.jpg",
    alt: "Takeover mit Lasern und LABEL.31-Visual auf der Bühne",
  },
  {
    id: "lulu",
    name: "Lulu",
    tagline: "Offlocations.",
    description:
      "Elektronische Musik in Räumen, die man so nicht erwartet: urbane Spots, temporäre Flächen. Mit Motion im alten Galeria Kaufhof in Mainz, über 1.200 Gäste.",
    accentColor: "var(--accent-lulu)",
    mediaType: "image",
    mediaUrl: "/images/formats/offlocation-lulu.jpg",
    alt: "Crowd bei einem Offlocation-Event",
  },
  {
    id: "daydrinking",
    name: "Daydrinking",
    tagline: "LABEL.31 x Zino's.",
    description:
      "Sonne, Drinks und elektronische Musik, die den Tag trägt. Mit regionalen Locations und Brands wie Bembel with Care, Zino's Spritz und dem Chez Darmstadt.",
    accentColor: "var(--accent-daydrinking-soft)",
    mediaType: "image",
    mediaUrl: "/images/formats/daydrinking-zinos.jpg",
    alt: "Gäste beim Daydrinking vor Zino's",
  },
  {
    id: "wm26",
    name: "WM26",
    tagline: "Football meets the floor.",
    description:
      "Einfach Fußball gucken kann jeder. Wir haben aus der WM26 und Musik ein neues Format gemacht. Gestartet als Experiment, geendet als absoluter Abriss.",
    accentColor: "var(--accent-wm26)",
    mediaType: "image",
    mediaUrl: "/images/formats/wm26-ball.jpg",
    alt: "DJ-Controller, Fußball und LABEL.31-Shirt auf Rasen",
  },
];
