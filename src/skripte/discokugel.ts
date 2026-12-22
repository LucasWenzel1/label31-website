/**
 * Discokugel aus echten Partyfotos. Reines WebGL, keine Bibliothek.
 * Sie startet als Chrom-Logo und zerfällt dann Kachel für Kachel in die Fotos.
 * 16 Fotos liegen in 8 Spalten und 2 Reihen auf der Kugel, zerlegt in Spiegelkacheln.
 */
const leinwand = document.querySelector<HTMLCanvasElement>("#kugel")!;
const dialog = document.querySelector<HTMLDialogElement>("#gross")!;
const bilder = [...dialog.querySelectorAll("figure")];
const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
const BAND = 1.1; // Breitengrad (rad), bis zu dem Fotos liegen; darüber nur Spiegel
const KIPPUNG = 0.22;

const zeige = (nr: number) => {
  bilder.forEach((b, i) => (b.hidden = i !== nr));
  dialog.showModal();
};
dialog.addEventListener("click", () => dialog.close());
document.querySelectorAll<HTMLElement>("[data-foto]").forEach((k) =>
  k.addEventListener("click", () => zeige(Number(k.dataset.foto))),
);

const VERTEX = `attribute vec2 p; varying vec2 v; void main(){ v=p; gl_Position=vec4(p,0.,1.); }`;
const FRAGMENT = `
precision highp float;
varying vec2 v; uniform float dreh, px; uniform float zerfall; uniform sampler2D atlas, logo;
const float PI=3.14159265, BAND=${BAND.toFixed(3)}, KIPP=${KIPPUNG.toFixed(3)};
float zufall(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 q=v*1.03; float r=length(q);
  if(r>1.){ gl_FragColor=vec4(0.); return; }
  vec3 chrom=texture2D(logo,vec2(q.x,-q.y)*.5+.5).rgb;
  float rand=1.-smoothstep(1.-px*2.,1.,r);
  if(zerfall<=0.){ gl_FragColor=vec4(chrom*rand,rand); return; }
  vec3 n=vec3(q,sqrt(1.-r*r));
  float c=cos(KIPP), s=sin(KIPP);
  vec3 k=vec3(n.x, c*n.y-s*n.z, s*n.y+c*n.z);
  float breite=asin(clamp(k.y,-1.,1.)), laenge=atan(k.x,k.z)+dreh;
  // Reihen und Kacheln: zum Pol hin weniger Kacheln je Reihe, wie bei einer echten Kugel
  float reihen=36., reihe=floor((breite/PI+.5)*reihen);
  float mitte=((reihe+.5)/reihen-.5)*PI;
  float anzahl=max(8.,floor(cos(mitte)*72./8.+.5)*8.);
  float l=mod(laenge,2.*PI)/(2.*PI)*anzahl, spalte=floor(l);
  vec2 innen=vec2(fract(l),fract((breite/PI+.5)*reihen));
  float z=zufall(vec2(spalte,reihe)), z2=zufall(vec2(reihe,spalte+9.));
  // Licht: jede Kachel ist flach und minimal verkippt
  float kl=(spalte+.5)/anzahl*2.*PI-dreh;
  vec3 kn=vec3(sin(kl)*cos(mitte),sin(mitte),cos(kl)*cos(mitte));
  kn=vec3(kn.x, c*kn.y+s*kn.z, -s*kn.y+c*kn.z);
  kn=normalize(kn+vec3(z-.5,z2-.5,0.)*.16);
  vec3 refl=reflect(vec3(0.,0.,-1.),kn);
  float glanz=pow(max(dot(refl,normalize(vec3(-.45,.75,.6))),0.),26.);
  float glanz2=pow(max(dot(refl,normalize(vec3(.8,.1,.55))),0.),40.);
  float spiegel=.34+.42*smoothstep(-.7,.9,refl.y)+(z-.5)*.34;
  vec3 farbe=vec3(spiegel)*vec3(.95,.98,1.03);
  if(abs(mitte)<BAND){
    float u=mod(laenge,2.*PI)/(2.*PI)*8., sp=floor(u), re=breite>0.?0.:1.;
    float w=re<.5?1.-breite/BAND:-breite/BAND;
    vec2 f=vec2(fract(u),clamp(w,0.,1.));
    // leichter Versatz je Kachel bricht das Bild wie echte Spiegel
    f=clamp(f+(vec2(z,z2)-.5)*.035,.01,.99);
    float nr=sp+re*8.;
    vec2 feld=vec2(mod(nr,4.),floor(nr/4.));
    vec3 foto=texture2D(atlas,(feld+f)/4.).rgb;
    farbe=foto*(.95+.5*z)+spiegel*.07;
  }
  farbe+=glanz*1.0+glanz2*.5;
  farbe*=mix(.42,1.,pow(n.z,.55));
  // Fugen, am Rand weicher
  vec2 a=min(innen,1.-innen); float fuge=smoothstep(.0,.09,min(a.x,a.y));
  farbe*=mix(.25,1.,mix(1.,fuge,smoothstep(.08,.4,n.z)));
  // Jede Kachel kippt zu ihrer eigenen Zeit vom Logo zum Foto und blitzt dabei kurz auf
  float kipp=clamp((zerfall*1.3-z*.6-(q.y*.5+.5)*.4)/.3,0.,1.);
  farbe=mix(chrom,farbe,step(.5,kipp))+pow(1.-abs(2.*kipp-1.),3.)*.55;
  gl_FragColor=vec4(farbe*rand,rand);
}`;

function start(gl: WebGLRenderingContext) {
  const teil = (art: number, code: string) => {
    const s = gl.createShader(art)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "Shader");
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, teil(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(prog, teil(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const uDreh = gl.getUniformLocation(prog, "dreh");
  const uZerfall = gl.getUniformLocation(prog, "zerfall");
  gl.uniform1i(gl.getUniformLocation(prog, "atlas"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "logo"), 1);
  const uPx = gl.getUniformLocation(prog, "px");

  // Alle 16 Fotos in eine Textur
  const atlas = document.createElement("canvas");
  atlas.width = atlas.height = 1024;
  const stift = atlas.getContext("2d")!;
  for (const platz of [gl.TEXTURE1, gl.TEXTURE0]) {
    gl.activeTexture(platz);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  // Erst wenn Logo und Fotos da sind, darf die Kugel zerfallen
  let bereit = false;
  const chrom = new Image();
  chrom.src = leinwand.dataset.logo!;
  const logoDa = chrom.decode().then(() => {
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, chrom);
    gl.activeTexture(gl.TEXTURE0);
    zeichne();
  }).catch(() => { zerfall = 1; });
  const hoch = async () => { await logoDa; bereit = true; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, atlas); zeichne(); };
  const quellen = JSON.parse(leinwand.dataset.kacheln!) as string[];
  void Promise.all(Array.from({ length: 16 }, async (_, i) => {
    const bild = new Image();
    bild.src = quellen[i % quellen.length]!;
    await bild.decode().catch(() => {});
    if (bild.naturalWidth) stift.drawImage(bild, (i % 4) * 256, Math.floor(i / 4) * 256, 256, 256);
  })).then(hoch);

  // 0 ist das Logo, 1 sind die Fotos. Negativ heißt: Das Logo bleibt noch kurz stehen.
  let zerfall = ruhig ? 1 : -0.7, imBild = false;
  let dreh = 0.4, tempo = ruhig ? 0 : 0.0022, greift = false, sichtbar = false, laeuft = false, vorher = 0;
  function zeichne() {
    gl.uniform1f(uDreh, dreh);
    gl.uniform1f(uZerfall, zerfall);
    gl.uniform1f(uPx, 2 / leinwand.width);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const bild = (t: number) => {
    const schritt = Math.min((t - vorher) / 16.7, 3);
    vorher = t;
    if (bereit && imBild && zerfall < 1) zerfall = Math.min(1, zerfall + schritt * 0.0095);
    if (!greift) {
      dreh += tempo * schritt;
      const ziel = ruhig ? 0 : Math.sign(tempo || 1) * 0.0022;
      tempo += (ziel - tempo) * 0.025 * schritt;
    }
    zeichne();
    laeuft = sichtbar && !document.hidden && (!ruhig || greift || Math.abs(tempo) > 0.0001);
    if (laeuft) requestAnimationFrame(bild);
  };
  const los = () => { if (!laeuft && sichtbar) { laeuft = true; vorher = performance.now(); requestAnimationFrame(bild); } };
  new IntersectionObserver(([e]) => { sichtbar = e!.isIntersecting; los(); }).observe(leinwand);
  // Wer weiterscrollt und wiederkommt, sieht wieder zuerst das Logo
  new IntersectionObserver(([e]) => {
    imBild = e!.intersectionRatio >= 0.6;
    if (!e!.isIntersecting && !ruhig) zerfall = -0.7;
  }, { threshold: [0, 0.6] }).observe(leinwand);
  document.addEventListener("visibilitychange", los);
  new ResizeObserver(() => {
    const g = Math.round(leinwand.clientWidth * Math.min(devicePixelRatio, 2));
    leinwand.width = leinwand.height = g;
    gl.viewport(0, 0, g, g);
    zeichne();
  }).observe(leinwand);

  // Ziehen dreht, Antippen öffnet
  let x0 = 0, y0 = 0, letztes = 0;
  leinwand.addEventListener("pointerdown", (e) => { greift = true; imBild = true; zerfall = Math.max(zerfall, 0); x0 = letztes = e.clientX; y0 = e.clientY; tempo = 0; leinwand.setPointerCapture(e.pointerId); los(); });
  leinwand.addEventListener("pointermove", (e) => {
    if (!greift) return;
    const d = -(e.clientX - letztes) / (leinwand.clientWidth / 2);
    letztes = e.clientX;
    dreh += d;
    tempo = d * 0.8;
  });
  leinwand.addEventListener("pointercancel", () => { greift = false; });
  leinwand.addEventListener("pointerup", (e) => {
    greift = false;
    los();
    if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8 || zerfall < 1) return;
    const nr = treffer(e, dreh);
    if (nr !== null) zeige(nr % bilder.length);
  });
}

/** Gleiche Rechnung wie im Shader: Welche Fotonummer liegt unter dem Finger? */
function treffer(e: PointerEvent, dreh: number): number | null {
  const b = leinwand.getBoundingClientRect();
  const x = ((e.clientX - b.left) / b.width * 2 - 1) * 1.03;
  const y = (1 - (e.clientY - b.top) / b.height * 2) * 1.03;
  const r = x * x + y * y;
  if (r > 1) return null;
  const z = Math.sqrt(1 - r), c = Math.cos(KIPPUNG), s = Math.sin(KIPPUNG);
  const breite = Math.asin(c * y - s * z);
  if (Math.abs(breite) > BAND) return null;
  const voll = 2 * Math.PI;
  const laenge = (((Math.atan2(x, s * y + c * z) + dreh) % voll) + voll) % voll;
  return Math.floor(laenge / voll * 8) + (breite > 0 ? 0 : 8);
}

// Erst laden, wenn die Kugel in die Nähe kommt
new IntersectionObserver((eintraege, beobachter) => {
  if (!eintraege.some((e) => e.isIntersecting)) return;
  beobachter.disconnect();
  const gl = leinwand.getContext("webgl", { alpha: true, antialias: false });
  if (gl) start(gl);
  else {
    leinwand.hidden = true;
    leinwand.closest("section")!.querySelector("details")!.open = true;
  }
}, { rootMargin: "600px" }).observe(leinwand);
export {};
