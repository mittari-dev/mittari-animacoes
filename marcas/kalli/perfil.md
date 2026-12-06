# Kalli: perfil

App de atendimento no WhatsApp para corretores e imobiliárias. Produto da Mittari.

## Preços (confirmados pelo fundador em 26/11)

| Plano | Preço |
|---|---|
| Site Kalli | R$ 67 |
| Kalli Corretor | R$ 397 |
| Kalli Imobiliária | R$ 697 + R$ 69,90 por pessoa |

## Dá para mostrar na tela (conferido)

- Conversas no celular como o WhatsApp (#149; refeitas em 05/12 no #161 e no #164, com filtros sem barra). **As réplicas em `kit/telas.js` foram copiadas antes disso (05/12, 12h22) e estão desatualizadas** (issue #2).
- Os avisos flutuam por cima da tela, com uma barra de tempo e o botão de fechar (#162, 05/12). O app toca dois bipes curtos de 880 Hz quando chega um aviso (`alertas-na-tela.tsx`, função `tocar`). Esse é o som de verdade do app.
- **Áudio do cliente:** desde 05/12 (#158), o áudio que chega pela Kapso vira texto (Groq), e o agente responde ao que foi dito. Sem chave, com falha ou com áudio longo, continua "[o cliente enviou um áudio]". Pela Evolution (QR), não conferi. Roda no backend, que volta com a VPS. **Testar com um áudio real antes de uma peça prometer isso.**
- "Assumir a conversa" e "Eu vou" no aviso e no sininho (código: `alertas-na-tela.tsx`, `central-de-notificacoes.tsx`, `conversas-page.tsx`, conferido em 02/12).
- **O agente responde o cliente no WhatsApp do corretor, na hora**, com as perguntas configuradas no Meu Agente (o que procura, o dia da visita; fundador). Ele marca a visita. Uma visita marcada sem corretor gera o aviso "Visita sem corretor" com o botão "Eu vou", e sem ninguém confirmado a Kalli cancela e oferece remarcar (réplica em `kit/telas.js`, a partir do código). **⚠️ Fora do ar até a VPS voltar (02 e 03/01/2027): nenhuma peça que mostra a Kalli respondendo vai ao ar antes disso.**
- Toda conversa fica na lista de Conversas, inclusive as que a Kalli respondeu sozinha.
- **O Meu Agente** guarda a região e os bairros, a faixa de preço, o que a Kalli não pode prometer, quando chamar o corretor e as perguntas frequentes. A Kalli responde com isso. Fonte: o Zelter configurou os bairros, o "nunca fazer" e 4 perguntas frequentes em 02/12 (lido no banco pela Central), e a implantação do Kit de Venda. **A conferir:** como a resposta sai quando o cliente pergunta de um bairro.
- A pausa do agente quando a atendente responde (#94, #102, #104, #108).
- Importação de imóveis por XML e por planilha.
- **A etiqueta "Qualificado"** existe (fundador, 05/12). O aviso "Cliente pronto" continua a conferir.
- **A Kalli responde o cliente em segundos** (fundador, 05/12). Pode ser dito assim.

## Existe hoje

- Metas, Financeiro e exportação de dados.
- Convite dentro do app (#112 e #113).
- Importação de clientes por planilha (`.csv` e `.xlsx`: nome, WhatsApp, e-mail), com a opção de a Kalli puxar conversa (`leads_import.go`, conferido em 05/12).
- `?origem=` com qualquer valor: `kalli.mittari.com.br/?origem=bio-instagram` chega como "bio-instagram" (fundador, 05/12).
- Conta de demonstração com tudo ligado e dados de exemplo (fundador, 05/12).

## Não existe (não prometer)


- Resposta automática no Direct para "TESTE" e "DEMO". **Hoje a resposta é manual.**
- Agendamento com 3 lembretes no WhatsApp.
- Resumo matinal durante o teste.
- Mensagem automática ao ativar.
- `kalli.app/onboarding`.
- Cobrança no 5º dia do teste.
- **Site Kalli como plano próprio (R$ 67).** Está no preço, mas o plano, o selo e o endereço `kalli…/s/<corretor>` não existem no app (`docs/15`, item D5). Confirmar com o chat de código antes de uma peça vender o site.

## Com data

- **Site da imobiliária: entrega em 20/12.** Peça que mostra o catálogo no link só depois disso.

**Conferir antes de usar:** a lista "existe" está incompleta. Antes de um roteiro citar um recurso, confirme no app ou com o fundador. Fonte: [Handoff do agy](https://github.com/mittari-dev/central/blob/main/Mittari/Inbox/Handoff%20do%20agy%20%E2%80%94%20conte%C3%BAdo%2C%20funis%20e%20skills%20%2823-11-2026%29.md), §3.
