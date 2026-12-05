// Efeitos da casa (05/12). Cada função põe a animação na timeline (tl) no tempo `at` (segundos).
// Vêm depois do kit.js no index.html, então usam F, tl, $, rnd e DUR de lá.
// Regra de variedade (portão 3): duas peças seguidas não repetem o efeito principal.
// Anote os efeitos usados no cena.json, em "efeitos": ["LUZ", "CHICOTE", ...].
const _el = (s) => (typeof s === "string" ? $(s) : s);
const _dentro = (alvo, cls) => {
  const i = document.createElement("i"); i.className = cls;
  if (getComputedStyle(alvo).position === "static") alvo.style.position = "relative";
  alvo.appendChild(i); return i;
};

// Luz que varre um objeto (celular, balão, cartão), como reflexo em vidro.
function LUZ(sel, at, d = 0.9) {
  const alvo = _el(sel); alvo.style.overflow = "hidden";
  const l = _dentro(alvo, "fx-luz");
  F(l, { xPercent: -160, opacity: 1 }, { xPercent: 300, duration: d, ease: "power2.inOut" }, at);
  tl.set(l, { opacity: 0 }, at + d);
}

// Câmera que entra num objeto (aproxima o #world até ele). `volta`: quando a câmera sai.
function CAMERA(sel, at, escala = 1.6, d = 0.8, volta = null) {
  const r = _el(sel).getBoundingClientRect(), R = $("#root").getBoundingClientRect();
  const ox = (((r.left + r.width / 2 - R.left) / R.width) * 100).toFixed(1) + "%";
  const oy = (((r.top + r.height / 2 - R.top) / R.height) * 100).toFixed(1) + "%";
  tl.set("#world", { transformOrigin: ox + " " + oy }, at);
  F("#world", { scale: 1 }, { scale: escala, duration: d, ease: "expo.inOut" }, at);
  if (volta !== null) F("#world", { scale: escala }, { scale: 1, duration: 0.6, ease: "expo.inOut" }, volta);
}

// Transição de chicote: o quadro sai borrado para um lado e a cena nova entra do outro. `at` = o corte.
function CHICOTE(at, dir = 1) {
  F("#stage", { x: 0, filter: "blur(0px)" }, { x: -dir * 1300, filter: "blur(18px)", duration: 0.18, ease: "power3.in" }, at - 0.18);
  F("#stage", { x: dir * 1300, filter: "blur(18px)" }, { x: 0, filter: "blur(0px)", duration: 0.24, ease: "power3.out" }, at);
}

// Clarão de luz (corte, impacto, revelação).
function FLASH(at, cor = "#ffffff", forca = 0.85) {
  tl.set("#flash", { background: cor }, at);
  F("#flash", { opacity: forca }, { opacity: 0, duration: 0.35, ease: "power2.out" }, at);
}

// Vazamento de luz quente atravessando o quadro (respiro, virada de clima).
function VAZAMENTO(at, d = 1.6, cor = "255,138,61") {
  const v = document.createElement("i"); v.className = "fx-vaza";
  v.style.background = `radial-gradient(circle, rgba(${cor},.45) 0%, rgba(${cor},0) 62%)`;
  $("#root").appendChild(v);
  F(v, { opacity: 0, x: -900, y: 200 }, { opacity: 1, x: 300, y: -200, duration: d / 2, ease: "sine.in" }, at);
  F(v, { opacity: 1, x: 300, y: -200 }, { opacity: 0, x: 1100, y: -500, duration: d / 2, ease: "sine.out" }, at + d / 2);
}

// Congela um objeto (a conversa que esfriou). Devolve uma função para descongelar no tempo dado.
function CONGELA(sel, at, d = 0.5) {
  const alvo = _el(sel); const g = _dentro(alvo, "fx-gelo");
  F(g, { opacity: 0 }, { opacity: 1, duration: d, ease: "power2.out" }, at);
  F(alvo, { filter: "saturate(1) brightness(1)" }, { filter: "saturate(0.25) brightness(1.12)", duration: d }, at);
  return (ate) => {
    F(g, { opacity: 1 }, { opacity: 0, duration: 0.3 }, ate);
    F(alvo, { filter: "saturate(0.25) brightness(1.12)" }, { filter: "saturate(1) brightness(1)", duration: 0.3 }, ate);
  };
}

// Falha de sinal: tremido com separação de cor (erro, mensagem que não chega).
function GLITCH(sel, at, n = 6) {
  const alvo = _el(sel);
  for (let i = 0; i < n; i++) {
    tl.set(alvo, { x: Math.round(rnd() * 40 - 20), skewX: Math.round(rnd() * 16 - 8), textShadow: "6px 0 #FF5A5E, -6px 0 #4FD8FF" }, at + i * 0.04);
  }
  tl.set(alvo, { x: 0, skewX: 0, textShadow: "none" }, at + n * 0.04);
}

// Foto ou vídeo-foto de fundo (banco com licença comercial, ou imagem gerada/modificada), com movimento lento.
// o: { brilho: 0.55, desfoque: 0, de: 1.08, ate: 1.2, anda: -3 }. A foto vai em trabalho/assets/.
function FOTO(src, at, ate, o = {}) {
  const im = document.createElement("img"); im.className = "fx-foto"; im.src = src;
  im.style.filter = `${o.desfoque ? `blur(${o.desfoque}px) ` : ""}brightness(${o.brilho ?? 0.55})`;
  $("#fotos").appendChild(im);
  F(im, { opacity: 0 }, { opacity: 1, duration: 0.3 }, at);
  F(im, { scale: o.de ?? 1.08, xPercent: 0 }, { scale: o.ate ?? 1.2, xPercent: o.anda ?? -3, duration: ate - at, ease: "none" }, at);
  F(im, { opacity: 1 }, { opacity: 0, duration: 0.3 }, ate - 0.3);
  return im;
}

// Poeira de luz no fundo, atrás dos objetos (profundidade).
function PARTICULAS(at, ate, n = 40) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.className = "fx-part"; const s = 2 + rnd() * 6;
    Object.assign(p.style, { left: rnd() * 1080 + "px", top: rnd() * 1920 + "px", width: s + "px", height: s + "px" });
    $("#fotos").appendChild(p);
    F(p, { opacity: 0, y: 0 }, { opacity: 0.2 + rnd() * 0.5, y: -(60 + rnd() * 160), duration: ate - at, ease: "none" }, at);
    tl.set(p, { opacity: 0 }, ate);
  }
}

// Um traço riscando o objeto ("Tá disponível sim." riscado).
function RISCA(sel, at, d = 0.35) {
  const r = _dentro(_el(sel), "fx-risco");
  F(r, { scaleX: 0 }, { scaleX: 1, duration: d, ease: "expo.out", transformOrigin: "0% 50%" }, at);
}

// Número que sobe (a conta: 0 → 24.000). Sem onUpdate: o render pula de quadro em quadro e callbacks não rodam no seek.
function CONTADOR(sel, at, de, ate, d = 1, fmt = (v) => Math.round(v).toLocaleString("pt-BR")) {
  const alvo = _el(sel); alvo.textContent = fmt(de);
  F(alvo, { textContent: de }, { textContent: ate, duration: d, ease: "power1.out", modifiers: { textContent: (v) => fmt(parseFloat(v)) } }, at);
}

// Um objeto que anda mais devagar que a câmera (plano de fundo) ou mais rápido (plano da frente).
function PARALAXE(sel, px = -30) {
  F(_el(sel), { x: 0 }, { x: px, duration: DUR, ease: "none" }, 0);
}
