/** Wirft Partyfotos hinter den Satz über uns. Die Reihenfolge ist bei jedem Besuch anders. */
const flaeche = document.querySelector<HTMLElement>(".wurf")!;
const bereich = flaeche.parentElement!;
const fein = matchMedia("(hover: hover) and (pointer: fine)").matches;
const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
const HOECHSTENS = fein ? 9 : 5;
// Startplätze in Prozent der Fläche, damit auch ohne Maus etwas liegt
const PLAETZE = fein ? [[16, 74], [84, 24], [66, 82]] : [[78, 14], [20, 52], [80, 88]];

const quellen = [...document.querySelectorAll<HTMLImageElement>("#fotoliste img")].map((b) => b.getAttribute("src")!);
for (let i = quellen.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [quellen[i], quellen[j]] = [quellen[j]!, quellen[i]!];
}

let nr = 0;
async function wirf(x: number, y: number) {
  const bild = new Image();
  bild.alt = "";
  bild.src = quellen[nr++ % quellen.length]!;
  await bild.decode().catch(() => {});
  if (!bild.naturalWidth) return;
  const lage = `translate(-50%, -50%) rotate(${(Math.random() * 16 - 8).toFixed(1)}deg)`;
  bild.style.left = `${x}px`;
  bild.style.top = `${y}px`;
  bild.style.transform = lage;
  flaeche.append(bild);
  if (!ruhig) bild.animate([{ transform: `${lage} scale(1.25)`, opacity: 0 }, { transform: lage, opacity: 1 }], { duration: 170, easing: "ease-out" });
  while (flaeche.childElementCount > HOECHSTENS) flaeche.firstElementChild!.remove();
}

function los() {
  const { width, height } = bereich.getBoundingClientRect();
  PLAETZE.forEach(([x, y]) => void wirf(width * x! / 100, height * y! / 100));
  if (ruhig) return;
  if (fein) {
    let x0 = -999, y0 = -999;
    bereich.addEventListener("pointermove", (e) => {
      if (Math.hypot(e.clientX - x0, e.clientY - y0) < 130) return;
      x0 = e.clientX; y0 = e.clientY;
      const r = bereich.getBoundingClientRect();
      void wirf(e.clientX - r.left, e.clientY - r.top);
    });
  } else {
    let zuletzt = scrollY, rechts = false;
    addEventListener("scroll", () => {
      if (Math.abs(scrollY - zuletzt) < 150) return;
      zuletzt = scrollY;
      const r = bereich.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      rechts = !rechts;
      const oben = Math.max(0, -r.top), unten = Math.min(r.height, innerHeight - r.top);
      void wirf(r.width * (rechts ? .8 : .2), oben + Math.random() * (unten - oben));
    }, { passive: true });
    bereich.addEventListener("click", (e) => {
      const r = bereich.getBoundingClientRect();
      void wirf(e.clientX - r.left, e.clientY - r.top);
    });
  }
}

if (quellen.length) {
  new IntersectionObserver((e, wache) => {
    if (!e.some((x) => x.isIntersecting)) return;
    wache.disconnect();
    los();
  }, { rootMargin: "400px" }).observe(bereich);
}
export {};
