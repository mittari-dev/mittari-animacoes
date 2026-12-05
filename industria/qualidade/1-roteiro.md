# Portão 1: roteiro

**Quando:** depois da etapa 7 (o gancho escolhido), **antes de gerar qualquer voz**. Roteiro reprovado nunca chega à produção.

**Como:** dar nota 0, 1 ou 2 a cada critério e anotar a nota e o motivo no fim de `planejamento/roteiro.md`.

| # | Critério | 0 | 1 | 2 |
|---|---|---|---|---|
| R1 | **Gancho** | Tema ("4 dicas para…"), cumprimento, apresentação, dia e hora ("Sábado, 16h") ou a resposta entregue já no gancho ("Nunca responda só 'sim'") | Concreto, mas não abre pergunta, ou leva mais de 2 s | **Abre uma pergunta que só o fim responde**, de preferência sobre um objeto na tela ("Por que esses aviões andam em círculo?", "Para de mandar isso pro seu cliente"). O gancho não entrega a resposta. Dito em até 2 s, **ou até 3 s quando o objeto já aparece na tela no primeiro quadro** (fundador, 05/12: a regra de 2 s empurrava o gancho para frase de slogan) |
| R2 | **Uma ideia só** | Duas mensagens disputando | Uma ideia, com um desvio | Dá para resumir em uma frase |
| R3 | **O vilão** | Não há obstáculo, só o produto | O obstáculo é genérico ("falta de tempo") | O obstáculo tem nome e mecanismo (na Kalli: o método manual, e como ele quebra) |
| R4 | **Promessa = entrega** | O gancho promete o que o vídeo não mostra | Entrega pela metade | O fim responde exatamente ao que o gancho abriu |
| R5 | **Funciona no mudo** | Sem a voz, ninguém entende | Entende pela metade | O texto na tela conta a história sozinho |
| R6 | **Específico** | Só abstrações | Um detalhe concreto | Número, nome, objeto ou fala real em quase toda frase |
| R7 | **A porta** | Não tem pedido, ou pede 2 coisas | Pede, mas a palavra é genérica ("SIM") | Um pedido, com palavra do assunto, e alguém para responder no mesmo dia |
| R8 | **Fala de gente** | O /humanizer reprova | Passa na 2ª reescrita | Passa de primeira |
| R9 | **Regras da marca** | Fere uma regra, ou usa 1 palavra da lista "nunca" do glossário (`regras.md`) | Encosta numa regra | Limpa, linha por linha, na língua do corretor |
| R10 | **Ritmo** | Frases longas, sem respiro | Ritmo regular, mas monótono | Frases curtas alternando com uma longa; dá para ler em voz alta sem perder o fôlego |
| R11 | **Desejo** | Mostra o produto ou ensina, e ninguém sai querendo nada | Mostra o problema, mas a solução não aparece na tela real, ou o custo de ficar sem ela não aparece | Mostra o tamanho do problema na vida de quem assiste, o jeito de hoje quebrando, a solução resolvendo na tela real (réplica feita a partir do código das telas vale; só o que está no `perfil.md`) (nos últimos ~20%, para não brigar com o R13) e o custo de ficar sem ela (dito como conta, se for conta). Quem assiste pensa "eu preciso disso" |
| R13 | **Vale sem a Kalli** | O produto aparece antes de 60% da peça | O produto aparece entre 60% e 75% | Quem nunca vai usar a Kalli sai sabendo algo do mercado; o produto entra só nos últimos 20 a 25% |
| R12 | **Porta certa** | A porta não combina com quem a peça atrai | Porta do funil certo, mas a mais de um toque ("link na bio") | A porta do funil da peça (`marcas/<marca>/funis.md`) e a um toque: figurinha de link nos Stories, palavra no direct ou nos comentários |

## Eliminatórios (reprova na hora, qualquer que seja a nota)

- **E1. Promete o que não existe** (fora de `marcas/<marca>/perfil.md`).
- **E2. Não cabe no tempo:** `beat_board.py` dá DOES-NOT-FIT.
- **E3. Número sem fonte apresentado como fato.** Conta pode, mas precisa dizer que é conta.

## Aprovado

**20 ou mais, de 26, e nenhum eliminatório.** **R11 com 0 reprova qualquer peça**; nas peças de quarta e sexta (Funil 1, ponte ou prova) o R11 precisa de 2. **R1 ou R13 com 0 também reprovam:** são o que os dados dizem que explica o alcance (as duas peças que saíram da bolha). Abaixo disso, o que fazer:

| Nota baixa em | Fazer |
|---|---|
| R1 | Voltar à etapa 7: mais 6 ganchos de outros tipos. Se nenhum passar, a ideia é fraca: etapa 5 |
| R2, R4 | Cortar. Quase sempre o roteiro tem duas ideias, e a segunda vira outra peça |
| R3 | `storytelling-conversion`, princípio 6 (o vilão): consequência, o que já se tentou e por que falhou |
| R5 | Reescrever o texto na tela antes da narração (`viral-captions-and-ctas/references/on-screen-text.md`) |
| R6 | Trocar cada abstração por um caso. Buscar em `marcas/<marca>/publico.md` as falas reais |
| R7 | Uma porta só, ligada ao funil da peça (`marcas/<marca>/funis.md`) |
| R8 | [Portão 2](2-humanizer.md) |
| R9 | Reler `regras.md` e corrigir linha por linha |
| R10 | Ler em voz alta e cortar as frases em que faltar fôlego |
| R11 | Os atos da peça: (1) o problema grande, como aula, na língua de quem assiste; (2) o jeito de hoje quebrando no dia real dele; (3) a solução na tela real; (4) a conta de ficar sem; (5) uma porta só. Ver `marcas/<marca>/oferta.md` |
| R12 | Trocar "link na bio" pelo destino a um toque de `marcas/<marca>/funis.md` (linha "Destino do link") |
| R13 | Empurrar o produto para o fim. A primeira parte tem que ensinar algo do mercado que vale para quem nunca vai comprar |
