# Portão 3: animação

**Quando:** na prévia (`npm run dev` do HyperFrames), **antes do render final**. Refazer uma camada na prévia não custa render.

**Como:**
1. Tirar uma captura a cada 2 s e uma em cada troca de cena. O `conferir-render.py --capturas` faz isso depois do render. Na prévia, faça à mão.
2. Dar nota de 0 a 5 a cada camada, olhando as capturas e o vídeo inteiro no celular.
3. Anotar as 12 notas na ficha, e no `cena.json` a lista `"efeitos"` usada.

**Aprovado: nenhuma camada abaixo de 3.** Camada abaixo de 3 é refeita sozinha. O resto do vídeo não se mexe.

Origem: o diagnóstico de 05/10 na Central (`18 Conteúdo/00 Manual/Animação — Diagnóstico Técnico e Stack 2.0`), que comparou os nossos vídeos A07 e A08 com a Zirtuno. Lá a nota foi 1 ou 2 em quase tudo. A causa: "montamos o vídeo como um site, e não como um filme".

| # | Camada | 1 (como um site) | 3 (passa) | 5 (como um filme) | Como subir |
|---|---|---|---|---|---|
| 1 | **Câmera** | Quadro parado, só os elementos entram e saem | Empurrão lento constante (2 a 4% por cena) | A câmera anda: aproxima, gira em volta, atravessa | Toda cena dentro de um `.camera` com `perspective`. O GSAP move `z`, `rotateX/Y` e `scale` |
| 2 | **Profundidade** | Tudo no mesmo plano | Dois planos (fundo desfocado e frente) | Três planos: fundo com grão, objeto, letra | Fundo com `blur`, frente sem. Grão por cima |
| 3 | **Objeto central** | Celular de CSS pequeno (40% da largura) | Objeto ocupa 60% do quadro | Objeto 3D com material e luz | Objeto da biblioteca (`industria/biblioteca/`): celular 3D do Blender, com a tela do app como textura |
| 4 | **Letra** | Frase inteira aparece em bloco | Entra por frase, no tempo da voz | Cada palavra entra na sílaba dela, e o peso muda na ênfase | `words.json` (tempo por palavra) e `kinetic-typography` |
| 5 | **Movimento** | Fade e deslize, easing padrão | `expo.out` para entrar | Peso: passa do ponto e volta (`back.out(1.4)`), com rastro | Nunca `linear` fora de contador |
| 6 | **Composição** | Metade do quadro vazia, texto encostado | Centrado, sem espaço morto | Quadro cheio, com respiro calculado e o foco num terço | `shot-composition` (banco) para o caso difícil |
| 7 | **Textura e luz** | Fundo liso | Grão e vinheta | Grão, vinheta, brilho nas partes claras e varredura de luz no objeto | `grao.png` do kit, vinheta em CSS |
| 8 | **Transição** | Corte seco ou fade em tudo | Corte com som | Corte casado, máscara ou virada de tema | `beat-sync-editing`: cortar na frase musical |
| 9 | **Som** | Só a narração | Narração e trilha | Trilha, mais um efeito em **todo** corte e em toda entrada importante | Sons da biblioteca. Som no quadro 1 |
| 10 | **Ritmo** | Algo parado mais de 2 s | Muda algo a cada 1,5 a 2 s | Ritmo que acelera até o ponto alto e respira depois | O `conferir-render.py` acha os trechos parados |
| 11 | **Imagem** *(05/12)* | Tudo é desenho de CSS | Uma imagem de verdade: tela do app (réplica do código) ou foto | Mistura: foto ou vídeo de banco, imagem gerada ou modificada, tela do app e desenho, cada uma onde conta mais | `FOTO()` em `ferramentas/hyperframes/efeitos.js`; telas em `marcas/kalli/kit/telas.js`. Ver "Imagens" abaixo |
| 12 | **Conceito** *(v2, 05/12)* | O formato antigo: a tela do app no centro, texto embaixo e o pedido no fim. **Nota 0, e a peça reprova** | Segue o `conceito.md` aprovado, com um estilo de `industria/estilos.md`, mas uma parte cai no modelo | O vídeo inteiro é o conceito: o mundo visual, as fontes, a paleta, o ponto alto e o mapa de som do `conceito.md`, e não se confunde com a peça anterior | Etapa 8, Parte A. Se a prévia não parece o conceito, volte à etapa 8, não à 9 |

## Variedade entre peças (05/12)

Duas peças postadas em seguida **não repetem o efeito principal** (o que segura o gancho e a virada). Cada peça usa 3 ou 4 efeitos de `ferramentas/hyperframes/efeitos.js` e anota a lista em `"efeitos"` no `cena.json`. Antes de montar, conferir a lista da peça anterior. Quem vê duas seguidas não pode reconhecer o molde.

Os efeitos: `CAMERA` (entra num objeto), `LUZ` (reflexo varrendo), `CHICOTE` (transição borrada), `FLASH` (clarão), `VAZAMENTO` (luz quente atravessando), `CONGELA` (a conversa esfria), `GLITCH` (falha de sinal), `PARTICULAS` (poeira de luz atrás), `RISCA` (traço no balão), `CONTADOR` (número subindo), `PARALAXE`, `FOTO` (imagem de fundo com movimento). Texturas do quadro: `"textura": "papel" | "tela" | "vhs"` no `cena.json`. A vitrine com todos está em `ferramentas/hyperframes/vitrine/`.

## Imagens (05/12)

**Não gravamos imagem própria** (decisão do dono, 05/12). O que entra:
1. **Telas do app**, sempre réplica feita do código (`marcas/kalli/kit/telas.js`), só com o que está em `perfil.md`.
2. **Foto ou vídeo de banco com licença comercial** (Pexels ou Unsplash, por exemplo). A fonte e a licença vão em `industria/biblioteca/imagens/FONTES.md`. Nada com rosto de pessoa reconhecível no papel de corretor ou cliente.
3. **Imagem gerada ou modificada** (ElevenLabs Image ou outra), para o que o banco não tem: placa "VENDE" num portão da Região dos Lagos, a Via Lagos parada. **Gasta crédito: gerar uma vez e guardar em `industria/biblioteca/imagens/`.** O prompt vai no `FONTES.md`.

Foto entra escurecida (`brilho` 0,4 a 0,6) e com movimento, atrás do objeto. **A exceção é a colagem** (estilo B de `industria/estilos.md`): nela, a imagem recortada e modificada é o próprio objeto.

**Recorte de notícia:** a notícia é recriada por nós (manchete reescrita, foto de banco), e a fonte vai na tela. Print de portal de notícia tem dono. Os outros cuidados estão em `marcas/<marca>/visual.md`.

## O que a marca acrescenta

`marcas/<marca>/visual.md` pode mudar o que vale 5. Exemplo: uma marca calma pede menos câmera. Mas não pode deixar nenhuma camada abaixo de 3.

## Referências do dono

A galeria de vídeos bons e ruins, com a nota e o porquê de cada um, fica em `marcas/<marca>/galeria.md`. **Quem dá a nota da galeria é o dono.** Quando a nota do agente e a do dono discordarem, vale a do dono, e a tabela acima é que muda.
