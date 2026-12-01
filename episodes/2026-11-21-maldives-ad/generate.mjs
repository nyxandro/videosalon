// Генератор сцен ролика «Солёный ветер — Мальдивы».
// Пишет index.html и compositions/s1..s6.html. Тексты, тайминги и раскладка — здесь, затем:
//   node episodes/2026-11-21-maldives-ad/generate.mjs
// Время на чтение текста — по library/motion-rules.md (мелкий текст от 2,2 с, средний от 1,8 с).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const FONTS = readFileSync(join(dir, "assets/fonts/fonts.css"), "utf8").trim().split("\n").join("\n    ");
const LOGO = readFileSync(join(dir, "assets/logos/solyonyi-veter.svg"), "utf8").trim();

const INK = "#12304a";
const CORAL = "#d9411f"; // белый текст на нём — контраст не ниже 4:1
const SERIF = "font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600;";
const SANS = "font-family: 'Manrope', sans-serif;";

// Линия разрыва бумаги в сцене 2: детерминированный зигзаг, без Math.random.
const TEAR = [0, 26, -18, 34, -10, 22, -30, 14, -24, 30, -12, 18, -28, 10, -20, 32, -16, 24, -8, 20, -22].map((o, i) => [540 + o, i * 96]);
const poly = (pts) => "polygon(" + pts.map(([x, y]) => `${x}px ${y}px`).join(", ") + ")";
const tearLeft = (shift) => poly([[0, 0], ...TEAR.map(([x, y]) => [x + shift, y]), [0, 1920]]);
const tearRight = (shift) => poly([[1080, 0], ...TEAR.map(([x, y]) => [x - shift, y]), [1080, 1920]]);

const scene = (id, css, body, script) => `<template>
  <style>
    ${FONTS}
    #root { position: absolute; inset: 0; overflow: hidden; background: #0b0d10; }
    .full { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920" lang="ru">
${body}
  </div>
  <script>
    (function () {
      var tl = gsap.timeline({ paused: true });
${script}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;

const video = (id, src, start, dur, mediaStart = 0, cls = "full") =>
  `<video id="${id}" class="clip ${cls}" data-start="${start}" data-duration="${dur}"${mediaStart ? ` data-media-start="${mediaStart}"` : ""} data-track-index="0" src="assets/media/${src}" muted playsinline></video>`;

// 1. Офис, понедельник.
function s1(id, D) {
  const css = `
    #${id}-cam { position: absolute; inset: 0; transform-origin: 50% 40%; }
    #${id}-shade { position: absolute; left: 0; right: 0; bottom: 0; height: 1100px; background: linear-gradient(to bottom, rgba(8,10,14,0) 0%, rgba(8,10,14,0.82) 62%, rgba(8,10,14,0.92) 100%); }
    #${id}-title { position: absolute; left: 64px; right: 64px; top: 1060px; ${SERIF} font-size: 136px; line-height: 0.95; color: #fff; }
    #${id}-sub { position: absolute; left: 64px; top: 1410px; ${SANS} font-weight: 500; font-size: 56px; color: #e8e2d6; }
    #${id}-sub b { font-weight: 800; color: #ff8a5b; }`;
  const body = `    <div id="${id}-cam">${video(id + "-v", "office.mp4", 0, D)}</div>
    <div id="${id}-shade"></div>
    <div id="${id}-title">Понедельник,<br>8:47</div>
    <div id="${id}-sub">до отпуска — <b>211 дней</b></div>`;
  const script = `      tl.fromTo("#${id}-cam", { scale: 1 }, { scale: 1.07, duration: ${D}, ease: "none" }, 0);
      tl.fromTo("#${id}-title", { y: 0 }, { y: -12, duration: ${D}, ease: "none" }, 0);
      tl.fromTo("#${id}-sub", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.0);`;
  return scene(id, css, body, script);
}

// 2. Офисный кадр рвётся, как бумага, за ним — океан.
function s2(id, D) {
  const css = `
    .${id}-half { position: absolute; inset: 0; }
    .${id}-paper { position: absolute; inset: 0; background: #f4efe6; }
    #${id}-left { transform-origin: 0% 100%; } #${id}-right { transform-origin: 100% 100%; }
    #${id}-title { position: absolute; left: 64px; right: 64px; top: 1130px; ${SERIF} font-size: 132px; line-height: 0.95; color: #fff; text-shadow: 0 6px 40px rgba(0, 25, 35, 0.55); }`;
  const body = `    ${video(id + "-v", "coast.mp4", 0, D)}
    <div id="${id}-title">А мог бы<br>быть здесь</div>
    <div class="${id}-half" id="${id}-left" data-layout-ignore><div class="${id}-paper" style="clip-path: ${tearLeft(14)};"></div><img class="full" src="assets/media/office-freeze-left.png" alt="" style="clip-path: ${tearLeft(0)};"></div>
    <div class="${id}-half" id="${id}-right" data-layout-ignore><div class="${id}-paper" style="clip-path: ${tearRight(14)};"></div><img class="full" src="assets/media/office-freeze-right.png" alt="" style="clip-path: ${tearRight(0)};"></div>`;
  const script = `      tl.fromTo("#${id}-left", { x: 0, y: 0, rotation: 0 }, { x: -10, y: 4, rotation: -0.6, duration: 0.15, ease: "power2.out" }, 0);
      tl.fromTo("#${id}-right", { x: 0, y: 0, rotation: 0 }, { x: 10, y: 6, rotation: 0.6, duration: 0.15, ease: "power2.out" }, 0);
      tl.fromTo("#${id}-left", { x: -10, y: 4, rotation: -0.6 }, { x: -820, y: 140, rotation: -14, duration: 0.75, ease: "power3.in", immediateRender: false }, 0.2);
      tl.fromTo("#${id}-right", { x: 10, y: 6, rotation: 0.6 }, { x: 820, y: 180, rotation: 14, duration: 0.75, ease: "power3.in", immediateRender: false }, 0.26);
      tl.fromTo("#${id}-title", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.8);`;
  return scene(id, css, body, script);
}

// 3. «МАЛЬДИВЫ»: буквы — окна в видео, камера пролетает сквозь букву.
function s3(id, D, origin) {
  const css = `
    #${id}-paper { position: absolute; inset: 0; background: #fff; display: flex; align-items: center; justify-content: center; transform-origin: ${origin}; }
    #${id}-word { font-family: 'Unbounded', sans-serif; font-weight: 900; font-size: 226px; line-height: 0.9; color: #000; text-align: center; letter-spacing: -0.02em; }
    #${id}-wipe { position: absolute; inset: 0; mix-blend-mode: screen; }`;
  const body = `    ${video(id + "-v", "villas.mp4", 0, D)}
    <div id="${id}-wipe"><div id="${id}-paper" data-layout-allow-overflow><div id="${id}-word">МАЛЬ<br>ДИВЫ</div></div></div>`;
  const script = `      tl.fromTo("#${id}-wipe", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power3.out" }, 0);
      tl.fromTo("#${id}-word", { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 0);
      tl.fromTo("#${id}-paper", { scale: 1 }, { scale: 70, duration: 0.9, ease: "expo.in" }, 1.75);
      tl.fromTo("#${id}-paper", { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, 2.6);`;
  return scene(id, css, body, script);
}

// 4. Полароиды падают на пляж и оживают; последний раскрывается на весь экран.
const P3_DROP = 6.0;
const LAND = 0.55;
function s4(id, D) {
  const pols = [
    { n: 1, clip: "swim-sq", cap: "Утренний заплыв", drop: 0.0, rot: -7, x: 230, y: 500 },
    { n: 2, clip: "turtle-sq", cap: "Черепахи у дома", drop: 2.9, rot: 4, x: 250, y: 540 },
    { n: 3, clip: "hammock-sq", cap: "Гамак у самой воды", drop: P3_DROP, rot: -2, x: 240, y: 520 },
  ];
  const land = LAND;
  const css = `
    .${id}-pol { position: absolute; width: 600px; height: 740px; }
    .${id}-frame { position: absolute; inset: 0; background: #fbf8f2; border-radius: 6px; box-shadow: 0 34px 60px rgba(0, 0, 0, 0.38); }
    .${id}-photo { position: absolute; left: 24px; top: 24px; width: 552px; height: 552px; overflow: hidden; background: #cfd8dc; }
    .${id}-photo img, .${id}-photo video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .${id}-cap { position: absolute; left: 24px; right: 24px; top: 596px; height: 120px; ${SERIF} font-size: 62px; line-height: 120px; color: ${INK}; text-align: center; white-space: nowrap; }
    #${id}-full { position: absolute; inset: 0; }`;
  const body =
    `    ${video(id + "-bg", "beach-top.mp4", 0, D)}\n` +
    pols
      .map(
        (p) => `    <div class="${id}-pol" id="${id}-p${p.n}" style="left: ${p.x}px; top: ${p.y}px;">
      <div class="${id}-frame"></div>
      <div class="${id}-photo"><img src="assets/media/${p.clip}-first.png" alt="">${video(`${id}-v${p.n}`, p.clip + ".mp4", +(p.drop + land).toFixed(2), +(D - p.drop - land).toFixed(2), 0, "")}</div>
      <div class="${id}-cap" id="${id}-c${p.n}">${p.cap}</div>
    </div>`
      )
      .join("\n") +
    // Последние 0,4 с — тот же гамак во весь экран, с той же секунды исходника: сцена 5 продолжает его без скачка.
    `\n    <div id="${id}-full">${video(id + "-vfull", "hammock-full.mp4", +(D - 0.4).toFixed(2), 0.4, +(D - 0.4 - pols[2].drop - land).toFixed(2))}</div>`;
  const script =
    pols
      .map(
        (p) => `      tl.fromTo("#${id}-p${p.n}", { y: -1600, rotation: ${p.rot - 22} }, { y: 0, rotation: ${p.rot}, duration: ${land}, ease: "power3.out" }, ${p.drop});
      tl.fromTo("#${id}-p${p.n}", { scale: 1.05 }, { scale: 1, duration: 0.25, ease: "power2.out" }, ${(p.drop + land - 0.05).toFixed(2)});
      tl.fromTo("#${id}-c${p.n}", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power1.inOut" }, ${(p.drop + land + 0.2).toFixed(2)});`
      )
      .join("\n") +
    `
      tl.fromTo("#${id}-p3", { scale: 1, rotation: -2, x: 0, y: 0 }, { scale: 3.6, rotation: 0, x: 0, y: 260, duration: 0.55, ease: "power3.in", immediateRender: false }, ${(D - 0.6).toFixed(2)});
      tl.fromTo("#${id}-full", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.in" }, ${(D - 0.4).toFixed(2)});`;
  return scene(id, css, body, script);
}

// 5. Посадочный талон и наклейка с ценой поверх гамака.
function s5(id, D, mediaStart) {
  const plane = `<svg viewBox="0 0 64 64" class="${id}-plane-svg"><path fill="currentColor" d="M60 30c0-2-2-3-4-3H40L26 6h-6l7 21H14l-5-6H4l3 11-3 11h5l5-6h13l-7 21h6l14-21h16c2 0 4-1 4-3z"/></svg>`;
  const css = `
    #${id}-shade { position: absolute; left: 0; right: 0; bottom: 0; height: 1000px; background: linear-gradient(to bottom, rgba(0, 20, 30, 0), rgba(0, 20, 30, 0.4)); }
    #${id}-ticket { position: absolute; left: 80px; top: 820px; width: 920px; height: 540px; background: #fffdf8; border-radius: 30px; box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
      -webkit-mask-image: radial-gradient(circle 28px at 0 330px, transparent 96%, #000 100%), radial-gradient(circle 28px at 100% 330px, transparent 96%, #000 100%);
      mask-image: radial-gradient(circle 28px at 0 330px, transparent 96%, #000 100%), radial-gradient(circle 28px at 100% 330px, transparent 96%, #000 100%);
      -webkit-mask-composite: source-in; mask-composite: intersect; }
    #${id}-label { position: absolute; left: 56px; top: 42px; ${SANS} font-weight: 800; font-size: 30px; letter-spacing: 0.2em; color: #7d8a95; }
    #${id}-mark { position: absolute; right: 56px; top: 34px; width: 54px; height: 54px; color: ${INK}; }
    #${id}-mark svg { width: 100%; height: 100%; }
    .${id}-city { position: absolute; top: 110px; ${SANS} font-weight: 800; font-size: 76px; color: ${INK}; }
    .${id}-code { position: absolute; top: 210px; ${SANS} font-weight: 500; font-size: 32px; letter-spacing: 0.12em; color: #7d8a95; }
    #${id}-from { left: 56px; } #${id}-to { right: 56px; } #${id}-fromc { left: 58px; } #${id}-toc { right: 58px; }
    #${id}-route { position: absolute; left: 380px; right: 290px; top: 150px; height: 4px; border-top: 4px dashed #c9d3da; }
    #${id}-plane { position: absolute; left: 360px; top: 120px; width: 64px; height: 64px; color: ${CORAL}; }
    .${id}-plane-svg { width: 100%; height: 100%; }
    #${id}-perf { position: absolute; left: 44px; right: 44px; top: 328px; border-top: 4px dashed #e2dacb; }
    #${id}-details { position: absolute; left: 56px; top: 380px; ${SANS} font-weight: 500; font-size: 48px; color: ${INK}; }
    #${id}-sticker { position: absolute; left: 688px; top: 1248px; width: 330px; height: 330px; border-radius: 50%; background: ${CORAL}; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; box-shadow: 0 16px 30px rgba(0, 0, 0, 0.25); }
    #${id}-sticker .a { ${SANS} font-weight: 500; font-size: 36px; }
    #${id}-sticker .b { ${SANS} font-weight: 800; font-size: 64px; line-height: 1.05; }
    #${id}-sticker .c { ${SANS} font-weight: 800; font-size: 40px; }`;
  const body = `    ${video(id + "-v", "hammock-full.mp4", 0, D, mediaStart)}
    <div id="${id}-shade"></div>
    <div id="${id}-ticket">
      <div id="${id}-label">ПОСАДОЧНЫЙ ТАЛОН</div>
      <div id="${id}-mark">${LOGO.replace('width="1em" height="1em"', "")}</div>
      <div class="${id}-city" id="${id}-from">МОСКВА</div>
      <div class="${id}-city" id="${id}-to">МАЛЕ</div>
      <div class="${id}-code" id="${id}-fromc">SVO</div>
      <div class="${id}-code" id="${id}-toc">MLE</div>
      <div id="${id}-route"></div>
      <div id="${id}-plane">${plane}</div>
      <div id="${id}-perf"></div>
      <div id="${id}-details">7 ночей на вилле над водой</div>
    </div>
    <div id="${id}-sticker" data-layout-allow-overlap><span class="a">от</span><span class="b">289 000 ₽</span><span class="c">за двоих</span></div>`;
  const script = `      tl.fromTo("#${id}-ticket", { y: 1150, rotation: -4 }, { y: 0, rotation: 0, duration: 0.6, ease: "power3.out" }, 0.3);
      tl.fromTo("#${id}-route", { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 0.95);
      tl.fromTo("#${id}-plane", { x: 0 }, { x: 200, duration: 0.7, ease: "power2.inOut" }, 0.95);
      tl.fromTo("#${id}-details", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.4);
      tl.fromTo("#${id}-sticker", { scale: 2.3, rotation: -40, opacity: 0 }, { scale: 1, rotation: -8, opacity: 1, duration: 0.18, ease: "power4.in" }, 3.0);
      tl.fromTo("#${id}-ticket", { y: 0 }, { y: 10, duration: 0.05, ease: "none", immediateRender: false }, 3.18);
      tl.fromTo("#${id}-ticket", { y: 10 }, { y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, 3.23);`;
  return scene(id, css, body, script);
}

// 6. Логотип собирается из волн на фоне заката.
function s6(id, D) {
  const css = `
    #root { background: #aebac8; }
    #${id}-vwrap { position: absolute; left: 0; top: 360px; width: 1080px; height: 1920px; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 300px); mask-image: linear-gradient(to bottom, transparent 0, #000 300px); }
    #${id}-logo { position: absolute; left: 450px; top: 262px; width: 180px; height: 180px; color: ${INK}; }
    #${id}-logo svg { width: 100%; height: 100%; overflow: visible; }
    #${id}-name { position: absolute; left: 40px; right: 40px; top: 446px; padding: 0 30px; ${SERIF} font-size: 116px; line-height: 1.32; color: ${INK}; text-align: center; overflow: hidden; }
    #${id}-cta { position: absolute; left: 64px; right: 64px; top: 622px; ${SANS} font-weight: 800; font-size: 54px; color: ${INK}; text-align: center; }
    #${id}-small { position: absolute; left: 64px; right: 64px; top: 706px; ${SANS} font-weight: 500; font-size: 40px; color: #2c4258; text-align: center; }
    #${id}-name span { display: inline-block; }`;
  const logo = LOGO.replace('width="1em" height="1em"', "")
    .replace("<circle ", `<circle id="${id}-ring" stroke-dasharray="600" `)
    .replace('<path d="M106', `<path id="${id}-sail1" d="M106`)
    .replace('<path d="M96', `<path id="${id}-sail2" d="M96`)
    .replace('<path d="M38', `<path id="${id}-wave1" stroke-dasharray="160" d="M38`)
    .replace('<path d="M54', `<path id="${id}-wave2" stroke-dasharray="120" d="M54`);
  const body = `    <div id="${id}-vwrap">${video(id + "-v", "sunset.mp4", 0, D)}</div>
    <div id="${id}-logo">${logo}</div>
    <div id="${id}-name"><span>Солёный ветер</span></div>
    <div id="${id}-cta">Бронируйте до 30 ноября</div>
    <div id="${id}-small">Подробности — по ссылке в профиле</div>`;
  const script = `      tl.fromTo("#${id}-ring", { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0.2);
      tl.fromTo("#${id}-sail1, #${id}-sail2", { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.45, ease: "back.out(1.8)", stagger: 0.08 }, 0.55);
      tl.fromTo("#${id}-wave1", { strokeDashoffset: 160 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out" }, 0.75);
      tl.fromTo("#${id}-wave2", { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out" }, 0.85);
      tl.fromTo("#${id}-name span", { y: 140 }, { y: 0, duration: 0.6, ease: "expo.out" }, 1.0);
      tl.fromTo("#${id}-cta", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 2.2);
      tl.fromTo("#${id}-small", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 4.6);`;
  return scene(id, css, body, script);
}

// Длительности посчитаны по таблице времени на чтение (library/motion-rules.md).
const S3_ORIGIN = "80.2% 43.9%"; // внутри толстой части буквы «Ь»: камера пролетает сквозь неё
const scenes = [
  { id: "s1", dur: 3.8, html: (id, d) => s1(id, d) },
  { id: "s2", dur: 3.2, html: (id, d) => s2(id, d) },
  { id: "s3", dur: 3.2, html: (id, d) => s3(id, d, S3_ORIGIN) },
  { id: "s4", dur: 10.1, html: (id, d) => s4(id, d) },
  { id: "s5", dur: 9.4, html: (id, d) => s5(id, d, +(10.1 - P3_DROP - LAND).toFixed(2)) },
  { id: "s6", dur: 8.8, html: (id, d) => s6(id, d) },
];

let t = 0;
const hosts = [];
for (const s of scenes) {
  writeFileSync(join(dir, "compositions", s.id + ".html"), s.html(s.id, s.dur));
  hosts.push(`      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${t.toFixed(1)}" data-duration="${s.dur}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`);
  t += s.dur;
}
const total = Math.round(t * 10) / 10;
writeFileSync(join(dir, "index.html"), `<!doctype html>
<html lang="ru" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b0d10; }
      #bg { position: absolute; inset: 0; background: #0b0d10; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
      <div id="bg"></div>
${hosts.join("\n")}
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`);
console.log("scenes:", scenes.map((s) => s.id + "=" + s.dur).join(" "), "total:", total);
