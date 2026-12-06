# Kalli: 3 peças de quarta para o dono de imobiliária (Funil 1, aprovadas 05/12/2026)

**Estado:** aprovadas pelo fundador em 05/12, fora do teste da regra 12. Antes de produzir: /humanizer e portão 1. Voz ElevenLabs e um som para cada acontecimento da tela, como no teste. O bug do `full_name` foi resolvido (fundador, 05/12), mas a tela da peça A ainda precisa ser conferida.

- **Porta:** DEMO no direct. O fundador responde e manda 2 horários (`funis.md`). A call tem 15 minutos.
- **Quando:** as quartas das 3 semanas do teste. As peças A e B mostram a Kalli respondendo, e por isso só vão ao ar com a VPS de volta (02 e 03/01/2027).
- **Fontes:**
  - A: o dono quer saber quem respondeu cada cliente (Zelter, 19/11; `publico.md`). O responsável aparece nas Conversas pelo `full_name`, que está com defeito na conta do Zelter (pedido no Inbox, 05/12). **Conferir a tela antes de gravar.**
  - B: os robôs que transferem ("vou te transferir para um dos nossos corretores", imobiliárias em 11 e 12/11; `publico.md`).
  - C: a pergunta do Zelter e os prazos do fundador (05/12; Decision Log, "Não quero ser cobaia"). Os 300 imóveis são do perfil Zelter em `publico.md`.
- **Regra 13:** cada peça tem tema, ângulo e fim próprios. A C é a única que cita um número, e ele é do fundador. A B não ataca o robô: o robô "não errou".
- **Risco na C:** ela cita a fala de um cliente real. Antes de gravar, pedir ao Zelter se pode usar a frase, mesmo sem o nome dele.

## A · Manda o print (dono: quem respondeu)

**Lição:** O dono descobre quem respondeu o cliente pedindo print. Quem pede print não sabe; quem sabe não precisa pedir.

**Tempo pelo `beat_board` (sem folga):** 34 s. O produto entra em 76%.

| Tempo | Voz | Tela |
|---|---|---|
| 0–4 s | Quem respondeu o cliente do anúncio de ontem? | O dono no escritório, o celular na mão, o grupo da equipe aberto |
| 4–8 s | Você pergunta no grupo. Ninguém lembra. Alguém manda: 'deixa eu ver'. | Grupo "Equipe": a pergunta do dono e um "deixa eu ver" de um corretor |
| 8–12 s | Meia hora depois chega um print. Do dia errado. | Um print de conversa chegando, com a data riscada |
| 12–18 s | O cliente não sabe que você não sabe. Ele só sabe que ninguém respondeu. | A conversa do cliente sem resposta, o "visto" sem resposta |
| 18–26 s | Dono que pede print toda semana não tem equipe que não trabalha. Tem cliente que ele não enxerga. | A lista de clientes apagada, um por um |
| 26–29 s | Na Kalli, cada conversa mostra quem respondeu, sem print. | **Réplica:** a lista de Conversas com o nome do corretor em cada uma |
| 29–34 s | Manda DEMO no direct. Em 15 minutos eu te mostro. | **"DEMO no direct · 15 min"** |

## B · Vou te transferir (dono: o robô que já paga)

**Lição:** O robô que transfere tudo para um corretor só muda a fila de lugar. O cliente espera do mesmo jeito, agora com uma mensagem a mais.

**Tempo pelo `beat_board` (sem folga):** 34 s. O produto entra em 71%.

| Tempo | Voz | Tela |
|---|---|---|
| 0–3 s | Seu cliente leu essa mensagem e esperou. | Balão de robô: **"Vou te transferir para um dos nossos corretores"** |
| 3–9 s | Muita imobiliária já paga robô. Ele responde rápido e passa pra frente. | O robô respondendo em 1 segundo; uma seta para "Corretores" |
| 9–13 s | Pra frente é a fila. O corretor tá numa visita. | A fila de conversas transferidas crescendo; o corretor dirigindo |
| 13–18 s | O cliente perguntou o bairro e o preço. Recebeu um 'aguarde'. | A pergunta do cliente e a resposta: "Aguarde um momento" |
| 18–24 s | O robô não errou. Só tirou a espera do relatório e deixou no celular do cliente. | Um relatório "respondido em 1 s" ao lado do celular do cliente esperando |
| 24–30 s | A Kalli responde a pergunta e passa pro corretor só quem quer visitar. | **Réplica:** a Kalli respondendo o bairro e o aviso "Eu vou" |
| 30–34 s | DEMO no direct, e você compara com o seu robô. | **"DEMO no direct · 15 min"** |

## C · Tá bem amarrado? (dono: não quero ser cobaia)

**Lição:** O dono de imobiliária não quer testar sistema. Quer receber pronto, com os imóveis e os clientes dele lá dentro.

**Tempo pelo `beat_board` (sem folga):** 31 s. O produto entra em 65%.

| Tempo | Voz | Tela |
|---|---|---|
| 0–4 s | 'Esse aplicativo tá bem amarrado?', perguntou um dono de imobiliária. | A pergunta escrita à mão num bloco de notas, sobre a mesa |
| 4–10 s | Ele já viu sistema novo virar trabalho dobrado, e a equipe voltar pro WhatsApp. | Uma planilha velha e um sistema novo, o mesmo imóvel cadastrado nos dois |
| 10–14 s | Quem tem trezentos imóveis não quer ser cobaia. | Uma pilha de pastas de imóveis |
| 14–20 s | Na Kalli Pronta, a gente traz seus imóveis e clientes e conecta o WhatsApp com vocês. | **Réplica:** a importação de imóveis por planilha, a lista enchendo |
| 20–27 s | A Kalli tá pronta há uns três meses. A gente constrói e testa há uns nove. | **"construída e testada há 9 meses"** |
| 27–31 s | Manda DEMO no direct. Em 15 minutos você vê funcionando. | **"DEMO no direct · 15 min"** |
