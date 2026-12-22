/** Zwei Scheinwerfer in den Flyerfarben auf dem ersten Bildschirm. Der erste folgt der Maus. Nur am Desktop. */
const buehne = document.querySelector<HTMLElement>(".buehne")!;
if (matchMedia("(min-width: 900px) and (hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let x = 62, y = 45, zx = x, zy = y, maus = 0, laeuft = false, sichtbar = false;
  buehne.addEventListener("pointermove", (e) => {
    const r = buehne.getBoundingClientRect();
    zx = (e.clientX - r.left) / r.width * 100;
    zy = (e.clientY - r.top) / r.height * 100;
    maus = performance.now();
  });
  const bild = (t: number) => {
    // Ohne Maus schwenkt das Licht langsam von selbst
    if (t - maus > 2500) { zx = 60 + Math.sin(t / 2600) * 24; zy = 45 + Math.cos(t / 3700) * 14; }
    x += (zx - x) * .09;
    y += (zy - y) * .09;
    buehne.style.setProperty("--x", `${x.toFixed(2)}%`);
    buehne.style.setProperty("--y", `${y.toFixed(2)}%`);
    buehne.style.setProperty("--x2", `${(100 - x).toFixed(2)}%`);
    laeuft = sichtbar && !document.hidden;
    if (laeuft) requestAnimationFrame(bild);
  };
  const los = () => { if (!laeuft && sichtbar) { laeuft = true; requestAnimationFrame(bild); } };
  new IntersectionObserver(([e]) => { sichtbar = e!.isIntersecting; los(); }).observe(buehne);
  document.addEventListener("visibilitychange", los);
}
export {};
