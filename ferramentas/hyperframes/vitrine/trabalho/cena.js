// Vitrine: cada efeito aparece uma vez, na ordem do cena.json.
const t1 = TELA.conversa("Rafael Souza", [
  { dir: "in", txt: "Tá disponível sim.", hora: "16:40" },
  { dir: "in", txt: "Dá pra ver sábado?", hora: "16:41" },
  { dir: "out", txt: "Oi, Rafael! Sábado dá sim. É pra morar ou investir?", quem: "Kalli", hora: "16:41" },
]);
$("#tela").appendChild(t1);
const lista = TELA.lista([
  { nome: "Rafael Souza", hora: "16:41", previa: "Dá pra ver sábado?", etapa: "Qualificado", quem: "agente", naoLidas: 2, ativa: true },
  { nome: "Ana Lima", hora: "15:02", previa: "[o cliente enviou um áudio]", quem: "agente" },
  { nome: "Marcos Paulo", hora: "ontem", previa: "Obrigado!", voce: true, quem: "pessoa" },
]);
lista.style.opacity = 0; $("#tela").appendChild(lista);
const av = TELA.aviso({ cliente: "Rafael Souza", motivo: "quer confirmar sábado", quando: "agora" });
Object.assign(av.style, { position: "absolute", left: "24px", right: "24px", bottom: "24px", width: "auto", opacity: 0 });
$("#screen").appendChild(av);

PARTICULAS(0, 14, 36);
POP("#phone", 0.1);
CAMERA(".app-msg.out", 1.0, 1.5, 0.8, 3.4);
LUZ("#phone", 1.9);
RISCA(".app-msg.in", 2.6);
CHICOTE(4.4);
tl.set(t1, { opacity: 0 }, 4.4); tl.set(lista, { opacity: 1 }, 4.4);
const desc = CONGELA("#phone", 5.4); desc(6.6);
VAZAMENTO(6.8);
POP(av, 7.6);
FLASH(8.0, "#FF6B2B", 0.5);
GLITCH(".app-urg-tit", 8.6);
HIDE("#phone", 9.8, 0.3);
SHOW("#conta", 10.0);
CONTADOR("#num", 10.0, 0, 24000, 1.2);
porta(11.6, "direct", "MANDA “TESTE”", "no direct · 7 dias de graça");
