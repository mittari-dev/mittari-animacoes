# Etapa 8: Conceito visual, direção e storyboard

> **Indústria v2 (05/12/2026).** Antes, esta etapa fixava uma linguagem de movimento por marca (uma curva, um tipo de transição), e toda peça seguia essa linguagem. Isso engessava os vídeos, e saiu. Agora **cada peça ganha um conceito visual próprio**, sobre a base da marca. Leia antes o intuito, no topo de `industria/ESPEC.md`.

| | |
|---|---|
| **Entra** | Roteiro aprovado, `marcas/<marca>/visual.md`, [`industria/estilos.md`](../estilos.md) |
| **Sai** | `<peça>/planejamento/conceito.md` (aprovado pelo dono) e `<peça>/planejamento/storyboard.md` |
| **Skill** | `motion-video-director` (§3 a §14: o diretor), `creative-brief` (a mensagem e o "mas não"), `shot-composition` (o quadro e a câmera), `animation-principles` (como se move), `color-motion` (a paleta), `image` (as imagens), `video-beat-board` (a conta do tempo) |
| **Portão** | O conceito existe e o dono aprovou. Ele não é o formato antigo (tela do app + texto + pedido). O storyboard tem som em cada acontecimento. Nada fica parado mais de 2 s |

## Parte A · O conceito (uma página por peça)

Escreva `planejamento/conceito.md` com estes campos:

1. **A peça numa frase:** o que quem assiste sente e leva. Vem da lição do roteiro.
2. **O tom:** 3 palavras e um "mas não" (`creative-brief`). Exemplo: "tenso, rápido, de rua, mas não desesperado".
3. **O estilo:** um de `industria/estilos.md`, ou a mistura de dois (por exemplo, "A no começo, C na prova, G na assinatura"). Diga por que esse estilo serve **a esta história**. Dentro do lote, não repita o estilo de outra peça.
4. **As referências:** de 2 a 4 (um vídeo, um print, um site), cada uma com o que roubar dela, mais uma antirreferência (o que não pode parecer). Se o dono mandou um vídeo de referência, desmonte-o com `motion-video-director` §13.
5. **A paleta da peça:** a base da marca (que predomina) e o que esta peça acrescenta: 1 acento e 2 ou 3 neutros (`color-motion`). Use a regra 60-30-10.
6. **As fontes da peça:** até 2 famílias e um acento manuscrito (`motion-video-director` §12). Pode sair do kit da marca. Fonte nova vem de site livre (Fontshare, Google Fonts, Open Foundry), com a licença anotada.
7. **As imagens:** o que é foto, o que é gerado, o que é desenho, o que é tela do app e de onde vem cada uma. Para imagem real, siga os cuidados de `marcas/<marca>/visual.md`.
8. **O ponto alto:** o segundo exato em que a peça explode (revelação, virada, 3D). Tudo antes prepara esse momento.
9. **A voz:** o tom da narração (ElevenLabs) e o roteiro de voz pronto para colar (`motion-video-director` §10a), com as marcações de emoção entre colchetes.
10. **O mapa de som:** a lista dos acontecimentos da tela e o som de cada um (`motion-video-director` §9). Diga de onde vem cada som: earshot, o som do próprio app, ElevenLabs Sound Effects ou Openverse CC0.

**O dono aprova o conceito** (ou os conceitos do lote, de uma vez) antes do storyboard. É barato mudar aqui e caro mudar no render.

## Parte B · A conta do tempo

1. **Escreva `planejamento/brief.json`:** `{"title": "...", "aspect": "9:16", "duration_s": 30, "lane": "motion-only"}`.
2. **Escreva `planejamento/beats.json`** com um item por frase da narração: `vo`, `on_screen` e `visual`.
3. **Rode** `python industria/skills/video-beat-board/scripts/beat_board.py --brief planejamento/brief.json --beats planejamento/beats.json --out planejamento/scene.json`.
   - **FITS:** segue.
   - **DOES-NOT-FIT:** corte as palavras que o script pedir. Não aumente a duração sem o dono.

## Parte C · O storyboard

Grave `planejamento/storyboard.md`, quadro a quadro, com estas colunas:

| Tempo | Voz | O que se vê | Câmera | Camadas (principal / apoio / ambiente) | Texto na tela | Som |
|---|---|---|---|---|---|---|

- **Uma frase de narração pode ter vários cortes de imagem.** A regra "nada parado mais de 2 s" vale dentro de cada frase.
- **Um movimento de câmera por batida** (`shot-composition`): empurrar, puxar, panorâmica, seguir ou paralaxe.
- **Toda mudança de mundo, revelação ou clique tem som.** A palavra de enchimento não tem.
- **Áreas seguras do 9:16:** nada importante nos 12% de cima nem nos 18 a 20% de baixo.

## Regras da marca que pesam aqui

Leia `marcas/<marca>/regras.md` e `marcas/<marca>/visual.md`. Quando a regra da marca e a da skill brigarem, vale a da marca. Mas a identidade da marca é base, não jaula.
