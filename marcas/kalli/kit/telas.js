// Réplicas das telas da Kalli, copiadas do código do app (imobiflow/frontend/src/components, 05/12):
// alertas-na-tela.tsx (aviso urgente: "Assumir a conversa" e "Eu vou") e conversas/conversas-page.tsx (lista e balões).
// Só o que existe no app (marcas/kalli/perfil.md). Escala 2x: o app é desenhado para ~390 px; a tela do celular do vídeo tem 764 px.
// Uso: $("#screen").appendChild(TELA.aviso({ cliente: "Rafael", motivo: "quer ver sábado", quando: "agora" }));
const _ini = (n) => n.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
const TELA = {
  // o.tipo: "pessoa" (A Kalli pediu uma pessoa → Assumir a conversa) ou "visita" (Visita sem corretor → Eu vou)
  aviso(o) {
    const pessoa = o.tipo !== "visita"; const d = document.createElement("div"); d.className = "app-urg";
    d.innerHTML = `<div class="app-urg-top"><span class="app-urg-tag"><i></i>Urgente · ${o.quando ?? "agora"}</span></div>
      <div class="app-urg-body"><p class="app-urg-tit">${pessoa ? (o.esperando ? `${o.cliente} está esperando` : "A Kalli pediu uma pessoa") : "Visita sem corretor"}</p>
      <p class="app-urg-txt">${pessoa ? `${o.cliente}${o.motivo ? ": " + o.motivo : ""}. A Kalli parou de responder e espera alguém assumir.` : `${o.cliente} · ${o.data ?? ""}`}</p>
      ${pessoa ? "" : `<div class="app-urg-barra"><b style="width:${o.pct ?? 70}%"></b></div>`}
      <p class="app-urg-obs">${pessoa ? "Na imobiliária, a gestão é avisada se ninguém assumir em 30 min." : "Sem ninguém confirmado, a Kalli cancela e oferece remarcar."}</p></div>
      <div class="app-urg-acoes"><span class="app-btn-urg">${pessoa ? "Assumir a conversa" : "Eu vou"}</span><span class="app-btn-fan">${pessoa ? "Ver conversa" : "Ver na Agenda"}</span></div>`;
    return d;
  },
  // c: [{ nome, hora, previa, voce, etapa, quem: "agente" | "celular" | "pessoa", naoLidas, ativa }]
  lista(c, agente = "Kalli") {
    const d = document.createElement("div"); d.className = "app-lista";
    d.innerHTML = c.map((x) => `<div class="app-item${x.ativa ? " ativa" : ""}">
      <span class="app-ava${x.ativa ? " dest" : ""}">${_ini(x.nome)}</span>
      <div class="app-item-m"><div class="app-item-l1"><span class="app-nome${x.naoLidas ? " nl" : ""}">${x.nome}</span><span class="app-hora${x.naoLidas ? " nl" : ""}">${x.hora}</span></div>
      <p class="app-previa">${x.voce ? "Você: " : ""}${x.previa}</p>
      <div class="app-etqs">${x.etapa ? `<span class="app-etq">${x.etapa}</span>` : ""}${x.quem === "pessoa" ? '<span class="app-etq pessoa">Com uma pessoa</span>' : x.quem === "celular" ? '<span class="app-etq pessoa">Respondido pelo celular</span>' : `<span class="app-etq agente">${agente}</span>`}</div></div>
      ${x.naoLidas ? `<span class="app-nl">${x.naoLidas}</span>` : ""}</div>`).join("");
    return d;
  },
  // m: [{ dir: "in" | "out", txt, quem, hora }] ; quem: "Kalli", "Pelo celular" ou o nome de quem digitou
  conversa(nome, m) {
    const d = document.createElement("div"); d.className = "app-conv";
    d.innerHTML = `<div class="app-conv-hdr"><span class="app-ava">${_ini(nome)}</span><p class="app-conv-nome">${nome}</p></div>
      <div class="app-conv-msgs">${m.map((x) => `<div class="app-msg ${x.dir}"><p>${x.txt}</p><p class="app-msg-q">${x.quem ? x.quem + " · " : ""}${x.hora}</p></div>`).join("")}</div>`;
    return d;
  },
};
