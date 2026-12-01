// Генератор сцен эпизода «нейросети против сеньора» (направление C, «выбивание слов»).
// Пишет index.html и compositions/s1..s7.html. Правки сценария, размеров и таймингов — здесь, затем:
//   node episodes/2026-11-21-ai-vs-it/generate.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const episodeDir = dirname(fileURLToPath(import.meta.url));
const fontsCssFile = join(episodeDir, "assets/fonts/fonts.css");

const fontsCss = readFileSync(fontsCssFile, "utf8").trim();
const logo = (name, cls) =>
  readFileSync(join(episodeDir, "assets/logos", name + ".svg"), "utf8")
    .trim()
    .replace('width="1em" height="1em"', 'class="' + cls + '"');

const YELLOW = "#ffe14d";
const INK = "#111";
const BRAND = { claude: "#d97757", openai: "#ffffff", githubcopilot: "#ffffff", googlegemini: "#8e75b2" };

// Fixed per-letter scatter values: deterministic, no Math.random.
const ROT = [-38, 24, -12, 45, -27, 31, -50, 18, 36, -22, 14, -41, 27, -9, 48];
const DX = [-1500, -1620, -1440, -1700, -1560, -1480, -1650, -1530, -1600, -1450, -1680, -1510, -1580, -1470, -1640];
const DY = [-420, -160, 90, -300, 140, -60, -480, 60, -220, 120, -380, -20, -260, 100, -140];

const letters = (word) => [...word].map((ch) => (ch === " " ? "<span>&nbsp;</span>" : "<span>" + ch + "</span>")).join("");

const baseCss = (id, bg) => `
    ${fontsCss.split("\n").join("\n    ")}
    #root { position: absolute; inset: 0; background: ${bg}; overflow: hidden; }
    #${id}-root * { box-sizing: border-box; }
    .${id}-big { position: absolute; left: 64px; font-family: 'Unbounded', sans-serif; font-weight: 900; text-transform: uppercase; line-height: 1; white-space: nowrap; }
    .${id}-big span { display: inline-block; }
    .${id}-cap { position: absolute; left: 64px; right: 64px; overflow: hidden; font-family: 'Manrope', sans-serif; font-weight: 800; text-transform: uppercase; text-align: center; line-height: 1.12; }
    .${id}-cap span { display: inline-block; }
    .${id}-tag { position: absolute; left: 64px; top: 1440px; font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 30px; letter-spacing: 0.14em; }
`;

const scene = (id, css, body, script) => `<template>
  <style>${css}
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

// Scene 1: hook.
function hook(id, dur) {
  const css = baseCss(id, YELLOW) + `
    .${id}-h { font-size: 132px; color: ${INK}; }
    #${id}-h1 { top: 560px; } #${id}-h2 { top: 712px; }
    #${id}-h3 { top: 864px; color: ${YELLOW}; background: ${INK}; padding: 10px 22px 6px; }
    #${id}-tag { color: ${INK}; }`;
  const body = `    <div class="${id}-big ${id}-h" id="${id}-h1">Навыки</div>
    <div class="${id}-big ${id}-h" id="${id}-h2">сеньора</div>
    <div class="${id}-big ${id}-h" id="${id}-h3">2026</div>
    <div class="${id}-tag" id="${id}-tag">ПРОВЕРКА НА ЗАМЕНЯЕМОСТЬ</div>`;
  const script = `      tl.fromTo("#${id}-h1, #${id}-h2, #${id}-h3", { x: 0 }, { x: 18, duration: ${dur - 0.3}, ease: "sine.inOut", stagger: 0.06 }, 0);
      tl.fromTo("#${id}-h3", { scale: 1 }, { scale: 1.06, duration: 0.5, ease: "power2.inOut", transformOrigin: "left center", immediateRender: false }, 0.6);
      tl.fromTo("#${id}-h1, #${id}-h2, #${id}-h3", { y: 0 }, { y: -1300, duration: 0.3, ease: "power3.in", stagger: 0.04, immediateRender: false }, ${dur - 0.32});
      tl.fromTo("#${id}-tag", { y: 0 }, { y: 120, duration: 0.25, ease: "power3.in" }, ${dur - 0.3});`;
  return scene(id, css, body, script);
}

// Scenes 2-5: a skill is knocked out by a logo.
function knockout(id, dur, { lines, size, logoName, caption, tag }) {
  const lh = Math.round(size * 1.12);
  const top = 470;
  const blockH = lh * lines.length;
  const diskTop = Math.round(top + blockH / 2 - 160);
  const capTop = diskTop + 320 + 60;
  let capY = capTop;
  const capHtml = caption
    .map((c, i) => {
      const html = `    <div class="${id}-cap" id="${id}-c${i}" style="top: ${capY}px; font-size: ${c.size}px; height: ${Math.round(c.size * 1.12)}px;"><span>${c.text}</span></div>`;
      capY += Math.round(c.size * 1.12) + 6;
      return html;
    })
    .join("\n");
  const css = baseCss(id, YELLOW) + `
    .${id}-w { font-size: ${size}px; color: ${INK}; }
    #${id}-disk { position: absolute; left: 380px; top: ${diskTop}px; width: 320px; height: 320px; border-radius: 50%; background: ${INK}; display: flex; align-items: center; justify-content: center; }
    .${id}-logo { width: 196px; height: 196px; color: ${BRAND[logoName]}; }
    .${id}-cap { color: ${INK}; }
    #${id}-tag { color: ${INK}; }`;
  const body = lines.map((w, i) => `    <div class="${id}-big ${id}-w" id="${id}-w${i}" style="top: ${top + i * lh}px;">${letters(w)}</div>`).join("\n") + `
    <div id="${id}-disk" data-layout-allow-occlusion>${logo(logoName, id + "-logo")}</div>
${capHtml}
    <div class="${id}-tag" id="${id}-tag">${tag}</div>`;
  const impact = 0.95;
  const exit = dur - 0.25;
  const script = `      var rot = ${JSON.stringify(ROT)}, dx = ${JSON.stringify(DX)}, dy = ${JSON.stringify(DY)};
${lines.map((_, i) => `      tl.fromTo("#${id}-w${i}", { y: 900 }, { y: 0, duration: 0.42, ease: "expo.out" }, ${(i * 0.06).toFixed(2)});`).join("\n")}
      tl.fromTo("${lines.map((_, i) => "#" + id + "-w" + i).join(", ")}", { x: 0 }, { x: 10, duration: 0.5, ease: "sine.inOut", immediateRender: false }, 0.42);
      tl.fromTo("#${id}-disk", { x: 900, rotation: 140 }, { x: 0, rotation: 0, duration: 0.22, ease: "power4.in" }, ${impact - 0.22});
      tl.fromTo("#${id}-disk", { scaleX: 1, scaleY: 1 }, { scaleX: 0.86, scaleY: 1.12, duration: 0.05, ease: "none", immediateRender: false }, ${impact});
      tl.fromTo("#${id}-disk", { scaleX: 0.86, scaleY: 1.12 }, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "elastic.out(1, 0.45)", immediateRender: false }, ${impact + 0.05});
      var spans = document.querySelectorAll("${lines.map((_, i) => "#" + id + "-w" + i + " span").join(", ")}");
      for (var i = 0; i < spans.length; i++) {
        tl.fromTo(spans[i], { x: 0, y: 0, rotation: 0 }, { x: dx[i % dx.length], y: dy[i % dy.length], rotation: rot[i % rot.length] * 3, duration: 0.55, ease: "power2.out" }, ${impact} + i * 0.012);
      }
${caption.map((_, i) => `      tl.fromTo("#${id}-c${i} span", { y: ${Math.round(caption[i].size * 1.4)} }, { y: 0, duration: 0.4, ease: "expo.out" }, ${(impact + 0.17 + i * 0.08).toFixed(2)});`).join("\n")}
      tl.fromTo("#${id}-disk", { x: 0 }, { x: -1100, duration: 0.25, ease: "power3.in", immediateRender: false }, ${exit.toFixed(2)});
${caption.map((_, i) => `      tl.fromTo("#${id}-c${i} span", { y: 0 }, { y: ${Math.round(caption[i].size * 1.4)}, duration: 0.2, ease: "power2.in", immediateRender: false }, ${(exit + i * 0.03).toFixed(2)});`).join("\n")}`;
  return scene(id, css, body, script);
}

// Scene 6: the one skill that logos bounce off.
function daily(id, dur) {
  const size = 134;
  const lh = Math.round(size * 1.12);
  const lines = ["Говорит", "на", "дейли"];
  const top = 430;
  const quoteTop = top + lh * lines.length + 24;
  const disks = [
    { name: "claude", from: [1100, -200], hit: [700, 120] },
    { name: "openai", from: [-1100, 100], hit: [-40, 260] },
    { name: "githubcopilot", from: [1100, 300], hit: [640, 330] },
    { name: "googlegemini", from: [-1100, -150], hit: [20, 40] },
  ];
  const css = baseCss(id, INK) + `
    .${id}-w { font-size: ${size}px; color: ${YELLOW}; }
    #${id}-quote { position: absolute; left: 64px; right: 64px; top: ${quoteTop}px; font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 46px; color: #f4f1ea; }
    .${id}-d { position: absolute; left: 0; top: ${top}px; width: 190px; height: 190px; border-radius: 50%; background: #2a2a2a; display: flex; align-items: center; justify-content: center; border: 4px solid ${YELLOW}; }
    .${id}-dl { width: 112px; height: 112px; }
    .${id}-cap { color: ${YELLOW}; }
    #${id}-tag { color: ${YELLOW}; }`;
  const body =
    lines.map((w, i) => `    <div class="${id}-big ${id}-w" id="${id}-w${i}" style="top: ${top + i * lh}px;">${w}</div>`).join("\n") +
    `\n    <div id="${id}-quote">«вчера работал над задачей»</div>\n` +
    disks.map((d, i) => `    <div class="${id}-d" id="${id}-d${i}" data-layout-allow-occlusion>${logo(d.name, id + "-dl").replace('class="' + id + '-dl"', 'class="' + id + '-dl" style="color: ' + BRAND[d.name] + ';"')}</div>`).join("\n") +
    `
    <div class="${id}-cap" id="${id}-c0" style="top: 1190px; font-size: 64px; height: 72px;"><span>Этого нейросети</span></div>
    <div class="${id}-cap" id="${id}-c1" style="top: 1268px; font-size: 64px; height: 72px;"><span>пока не умеют</span></div>
    <div class="${id}-tag" id="${id}-tag">НАВЫК 5 / 5</div>`;
  const hits = [0.62, 0.8, 0.98, 1.16];
  const script =
    lines.map((_, i) => `      tl.fromTo("#${id}-w${i}", { y: 900 }, { y: 0, duration: 0.42, ease: "expo.out" }, ${(i * 0.06).toFixed(2)});`).join("\n") +
    `\n      tl.fromTo("#${id}-quote", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.3);\n` +
    disks
      .map((d, i) => {
        const t = hits[i];
        return `      tl.fromTo("#${id}-d${i}", { x: ${d.from[0]}, y: ${d.from[1]}, rotation: 0 }, { x: ${d.hit[0]}, y: ${d.hit[1]}, rotation: ${i % 2 ? -90 : 90}, duration: 0.18, ease: "power4.in" }, ${(t - 0.18).toFixed(2)});
      tl.fromTo("#${id}-d${i}", { x: ${d.hit[0]}, y: ${d.hit[1]} }, { x: ${d.hit[0] + (d.from[0] > 0 ? 260 : -260)}, y: 1700, rotation: ${i % 2 ? -400 : 400}, duration: 0.6, ease: "power2.in", immediateRender: false }, ${t.toFixed(2)});
      tl.fromTo("${lines.map((_, j) => "#" + id + "-w" + j).join(", ")}", { x: 0 }, { x: ${i % 2 ? -8 : 8}, duration: 0.04, ease: "none", immediateRender: false }, ${t.toFixed(2)});
      tl.fromTo("${lines.map((_, j) => "#" + id + "-w" + j).join(", ")}", { x: ${i % 2 ? -8 : 8} }, { x: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, ${(t + 0.04).toFixed(2)});`;
      })
      .join("\n") +
    `
      tl.fromTo("#${id}-c0 span", { y: 90 }, { y: 0, duration: 0.4, ease: "expo.out" }, 1.55);
      tl.fromTo("#${id}-c1 span", { y: 90 }, { y: 0, duration: 0.4, ease: "expo.out" }, 1.63);`;
  return scene(id, css, body, script);
}

// Scene 7: final.
function finale(id, dur) {
  const names = ["claude", "openai", "githubcopilot", "googlegemini"];
  const css = baseCss(id, YELLOW) + `
    .${id}-w { font-size: 124px; color: ${INK}; }
    .${id}-cap { color: ${INK}; }
    .${id}-row { position: absolute; top: 1250px; width: 150px; height: 150px; border-radius: 50%; background: ${INK}; display: flex; align-items: center; justify-content: center; }
    .${id}-rl { width: 90px; height: 90px; }`;
  const rowLeft = [180, 370, 560, 750];
  const body = `    <div class="${id}-big ${id}-w" id="${id}-w0" style="top: 620px;">Держись</div>
    <div class="${id}-cap" id="${id}-c0" style="top: 820px; font-size: 76px; height: 86px;"><span>Ты пока</span></div>
    <div class="${id}-cap" id="${id}-c1" style="top: 912px; font-size: 76px; height: 110px; line-height: 1.35;"><span>незаменим 🫡</span></div>
` + names.map((n, i) => `    <div class="${id}-row" id="${id}-r${i}" style="left: ${rowLeft[i]}px;">${logo(n, id + "-rl").replace('class="' + id + '-rl"', 'class="' + id + '-rl" style="color: ' + BRAND[n] + ';"')}</div>`).join("\n") + `
    <div class="${id}-cap" id="${id}-c2" style="top: 1430px; font-size: 34px; height: 40px;"><span>…пока</span></div>`;
  const script = `      tl.fromTo("#${id}-w0", { y: 900 }, { y: 0, duration: 0.42, ease: "expo.out" }, 0);
      tl.fromTo("#${id}-c0 span", { y: 110 }, { y: 0, duration: 0.4, ease: "expo.out" }, 0.3);
      tl.fromTo("#${id}-c1 span", { y: 110 }, { y: 0, duration: 0.4, ease: "expo.out" }, 0.38);
${names.map((_, i) => `      tl.fromTo("#${id}-r${i}", { y: 800 }, { y: 0, duration: 0.45, ease: "back.out(1.6)" }, ${(0.85 + i * 0.1).toFixed(2)});`).join("\n")}
      tl.fromTo("#${id}-c2 span", { y: 50 }, { y: 0, duration: 0.35, ease: "expo.out" }, 1.4);
      tl.fromTo("#${id}-w0", { x: 0 }, { x: 14, duration: ${dur - 0.4}, ease: "sine.inOut", immediateRender: false }, 0.4);`;
  return scene(id, css, body, script);
}

const scenes = [
  { id: "s1", dur: 2.0, html: (id, d) => hook(id, d) },
  { id: "s2", dur: 2.6, html: (id, d) => knockout(id, d, { lines: ["Пишет", "код"], size: 178, logoName: "claude", caption: [{ text: "Claude", size: 76 }, { text: "справится быстрее", size: 64 }], tag: "НАВЫК 1 / 5" }) },
  { id: "s3", dur: 2.6, html: (id, d) => knockout(id, d, { lines: ["Гуглит", "ошибки"], size: 152, logoName: "openai", caption: [{ text: "ChatGPT", size: 76 }, { text: "уже нашёл ответ", size: 64 }], tag: "НАВЫК 2 / 5" }) },
  { id: "s4", dur: 2.6, html: (id, d) => knockout(id, d, { lines: ["Ревьюит", "чужой", "код"], size: 130, logoName: "githubcopilot", caption: [{ text: "Copilot", size: 76 }, { text: "заметил баг первым", size: 64 }], tag: "НАВЫК 3 / 5" }) },
  { id: "s5", dur: 3.0, html: (id, d) => knockout(id, d, { lines: ["Пишет", "доки"], size: 178, logoName: "googlegemini", caption: [{ text: "Gemini напишет", size: 72 }, { text: "хотя их и раньше", size: 56 }, { text: "никто не писал", size: 56 }], tag: "НАВЫК 4 / 5" }) },
  { id: "s6", dur: 3.1, html: (id, d) => daily(id, d) },
  { id: "s7", dur: 3.6, html: (id, d) => finale(id, d) },
];

let t = 0;
const hosts = [];
for (const s of scenes) {
  writeFileSync(join(episodeDir, "compositions", s.id + ".html"), s.html(s.id, s.dur));
  hosts.push(`      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${t.toFixed(1)}" data-duration="${s.dur}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`);
  t += s.dur;
}
const total = Math.round(t * 10) / 10;

writeFileSync(join(episodeDir, "index.html"), `<!doctype html>
<html lang="ru" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: ${YELLOW}; }
      #bg { position: absolute; inset: 0; background: ${YELLOW}; }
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
