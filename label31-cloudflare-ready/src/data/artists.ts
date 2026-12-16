export interface ArtistFact {
  label: string;
  value: string;
}

export interface ArtistItem {
  id: string;
  name: string;
  genreLabel?: string;
  badge?: string;
  accentColor: string;
  accentTextColor: string;
  imageUrl?: string;
  bio: string[];
  facts: ArtistFact[];
  /** Optional: SoundCloud-URL ergänzen, sobald öffentlich hinterlegt */
  soundcloudUrl?: string;
}

export const ARTISTS: ArtistItem[] = [
  {
    id: "traumtherapie",
    name: "Traumtherapie",
    genreLabel: "Techno · 150–160 BPM",
    accentColor: "var(--accent-homesession)",
    accentTextColor: "var(--accent-homesession-text)",
    imageUrl: "/images/artists/artist-traumtherapie.jpg",
    bio: [
      "Traumtherapie steht für Techno in seiner dichtesten Form. 150 bis 160 BPM, harte Kicks, tiefe Basslinien und eine Energie, die keine Ausreden kennt. Kein sanfter Einstieg, kein Kompromiss, nur der Floor und der Moment.",
      "Als Teil der LABEL.31 Crew ist Traumtherapie das dunkle Herz jeder HomeSession.",
    ],
    facts: [
      { label: "Genre", value: "Techno" },
      { label: "Tempo", value: "150–160 BPM" },
      { label: "Home", value: "Darmstadt" },
      { label: "Format", value: "HomeSession" },
    ],
  },
  {
    id: "jd-deew-music",
    name: "jd.deew.music",
    genreLabel: "Bouncy Techno · Trance",
    accentColor: "var(--accent-takeover)",
    accentTextColor: "var(--accent-takeover)",
    imageUrl: "/images/artists/artist-jd-deew.jpg",
    bio: [
      "jd.deew.music bringt Bouncy Techno und Trance zusammen. Ein Sound zwischen Energie und Euphorie, der den Floor in Bewegung hält. Keine langen Intros, stattdessen Drive und eine Bassline, die den Körper übernimmt.",
      "BPM over Feelings. Immer.",
    ],
    facts: [
      { label: "Genre", value: "Bouncy Techno · Trance" },
      { label: "Motto", value: "BPM over Feelings" },
      { label: "Home", value: "Frankfurt" },
      { label: "Insta", value: "@jd.deew" },
    ],
  },
  {
    id: "hajnk",
    name: "HAJNK",
    genreLabel: "Groove Tech House · Latin",
    accentColor: "var(--accent-face2face)",
    accentTextColor: "var(--accent-face2face)",
    imageUrl: "/images/artists/artist-hajnk.jpg",
    bio: [
      "HAJNK steht für Groove Tech House mit perkussivem Drive und lateinamerikanischen Einflüssen. Basslines, die greifen. Rhythmen, die bewegen. Ein Sound, der sich nicht entscheiden muss, weil er alles auf einmal ist.",
      "Wer einmal auf dem Floor war, wenn HAJNK auflegt, weiß warum.",
    ],
    facts: [
      { label: "Genre", value: "Groove Tech House" },
      { label: "Vibe", value: "Percussive · Latin" },
      { label: "Home", value: "Darmstadt / Frankfurt" },
      { label: "Format", value: "Face 2 Face" },
    ],
  },
  {
    id: "zeitspiel",
    name: "Zeitspiel",
    genreLabel: "Trance · Bounce · Groove",
    accentColor: "var(--accent-lulu)",
    accentTextColor: "var(--accent-lulu)",
    imageUrl: "/images/artists/artist-zeitspiel.jpg",
    bio: [
      "Zeitspiel spielt mit Zeit, Energie und Erwartung. Trance gibt die Euphorie, Bounce den Antrieb, Groove hält alles zusammen. Ein Build-up, der kein Ende zu kennen scheint. Und dann: der Drop.",
      "Der Artist, der einen Raum in Spannung hält und genau im richtigen Moment loslässt.",
    ],
    facts: [
      { label: "Genre", value: "Trance · Bounce" },
      { label: "Vibe", value: "Groove" },
      { label: "Home", value: "Darmstadt" },
      { label: "Format", value: "Offsessions" },
    ],
  },
  {
    id: "marcigar2000",
    name: "Marcigar2000",
    badge: "GUEST",
    accentColor: "var(--accent-daydrinking)",
    accentTextColor: "var(--accent-daydrinking)",
    bio: [
      "Marcigar2000 bringt Italo Disco, House und mediterrane Vibes auf den Floor. Ein Sound zwischen Nostalgie und Dancefloor-Energie. Club-Klassiker, die sich anfühlen wie das erste Mal.",
    ],
    facts: [
      { label: "Genre", value: "Italo Disco · House" },
      { label: "Vibe", value: "Mediterran" },
      { label: "Status", value: "Guest Artist" },
    ],
  },
];
