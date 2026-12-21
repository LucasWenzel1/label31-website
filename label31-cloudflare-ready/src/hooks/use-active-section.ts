import { useEffect, useState } from "react";

export interface SectionChapter {
  id: string;
  label: string;
  glow: string;
}

export const SECTION_CHAPTERS: SectionChapter[] = [
  { id: "top", label: "Doors", glow: "#9aa0ab" },
  { id: "dates", label: "Next up", glow: "#d1d3d4" },
  { id: "about", label: "Wer wir sind", glow: "#60007b" },
  { id: "formate", label: "Die Formate", glow: "#ff2f9b" },
  { id: "break", label: "Peak time", glow: "#ff6b35" },
  { id: "community", label: "Community", glow: "#b347d1" },
  { id: "artists", label: "Die Crew", glow: "#d0acff" },
  { id: "merch", label: "Merch", glow: "#aad672" },
  { id: "kontakt", label: "Let's make a night", glow: "#9aa0ab" },
];

export function useActiveSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideCornerMark, setHideCornerMark] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      setIsScrolled(scrollY > 24);

      let current = 0;
      for (let i = 0; i < SECTION_CHAPTERS.length; i++) {
        const el = document.getElementById(SECTION_CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top < vh * 0.5) {
          current = i;
        }
      }
      setActiveIndex(current);
      document.documentElement.style.setProperty(
        "--section-glow",
        SECTION_CHAPTERS[current].glow
      );

      const footer = document.querySelector("footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < vh : false;
      setHideCornerMark(current > 5 || nearFooter);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return {
    activeIndex,
    totalChapters: SECTION_CHAPTERS.length,
    activeChapter: SECTION_CHAPTERS[activeIndex],
    isScrolled,
    hideCornerMark,
  };
}
