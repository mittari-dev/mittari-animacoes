# Etapa 9: Produção

> **Indústria v2 (05/12/2026).** A produção agora parte do conceito da peça, e não de um modelo pronto. O som e a voz deixaram de ser opcionais.

| | |
|---|---|
| **Entra** | `planejamento/conceito.md` e `planejamento/storyboard.md` aprovados, `marcas/<marca>/kit/`, `ferramentas/` |
| **Sai** | O vídeo em `<peça>/final/` |
| **Skill** | HyperFrames (o motor), e a skill de cada técnica que o conceito pede (tabela abaixo) |
| **Portão** | Renderizado no formato da grade, com voz ElevenLabs, trilha e o mapa de som inteiro |

## O motor e a base

O motor é o HyperFrames, com HTML, CSS e GSAP, renderizado quadro a quadro. A base da casa ([`ferramentas/hyperframes/`](../../ferramentas/hyperframes/LEIA-ME.md)) dá o encanamento: o montador, o kit, os efeitos, o mix e o render.

**A base não dá a cara do vídeo.** O `modelo-cena/` é só o ponto de partida técnico. Se o vídeo terminar parecido com o modelo (celular no centro, texto embaixo, pedido no fim), o conceito não foi seguido. Volte à etapa 8.

## As técnicas, e onde aprender cada uma

| O conceito pede | Leia |
|---|---|
| Texto animado: palavra por palavra, troca de palavra, embaralhar | `kinetic-typography`, `motion-video-director` §12 |
| Cortes no ritmo da música | `beat-sync-editing` |
| Como cada coisa se move (curva, duração, peso, escalonamento) | `animation-principles` |
| Câmera, profundidade e paralaxe | `shot-composition` |
| Paleta, gradiente e o "look" de cinema | `color-motion` |
| Fundo vivo: malha, aurora, partículas | `motion-background` |
| Traço que se desenha, morph, objeto num caminho | `svg-animation` |
| Feito à mão | `whiteboard-animation` |
| Cidade, prédio e maquete | `isometric-animation` |
| 3D no pico: celular girando, símbolo extrudado | `threejs-animation`, `motion-video-director` §11 |
| Número contando, gráfico se desenhando | `diagram-animation` |
| A assinatura da marca | `logo-animation` |
| Ícone ou personagem pronto | `lottie-animation` |
| Montagem, colagem e foto tratada | `image`, `motion-video-director` §5 e §6 |
| A tela do app (como prova) | `marcas/<marca>/kit/telas.js`, copiada do código e atualizada |
| Arco de lançamento, revelação no drop | `launch-video` |

Muitas dessas skills trazem código de Remotion ou de After Effects. Pegue a técnica e os números, e escreva no HyperFrames.

## Como fazer

1. **Copie `ferramentas/hyperframes/modelo-cena/`** para `videos/<data>_<marca>_<nome>/` e escreva a cena pelo storyboard (`cena.json`, `cena.css`, `cena.html` e `cena.js`). As fontes novas do conceito vão em `trabalho/assets/fonts/`.
2. **Voz (ElevenLabs, sempre).** Antes de gerar, leia [`industria/custos.md`](../custos.md). Use o roteiro de voz do conceito (`motion-video-director` §10a), com as marcações de emoção. Gere frase por frase, numa tomada só. Frase ruim é regenerada sozinha.
3. **Som, pelo mapa de som do conceito.** Procure nesta ordem:
   1. `industria/biblioteca/` (o que já existe);
   2. **earshot** (gera no próprio PC, sem custo);
   3. o som do próprio app, quando a peça mostra o app (os dois bipes de 880 Hz do aviso da Kalli);
   4. **ElevenLabs Sound Effects** (gasta crédito: uma tomada por som);
   5. **Openverse, só CC0** (ambiente real: praia, estrada, rua).

   Todo som novo vai para `industria/biblioteca/`, com o nome do acontecimento e a fonte.
4. **Mix:** a voz fica de 10 a 15 dB acima da trilha, e a trilha baixa quando a voz entra. Os efeitos ficam por cima. O transiente do som cai no quadro do acontecimento, com no máximo 1 quadro de diferença. O volume final é −14 LUFS (`motion-video-director` §9).
5. **Prévia e render:** `node ferramentas/hyperframes/montar.mjs <pasta>` e `npm run dev` para a prévia (portão 3). Aprovada a prévia, rode `ferramentas/hyperframes/render.sh <pasta> <marca>_<nome>`, que monta, renderiza, fecha e roda o portão 4.
6. **Skills do HyperFrames:** a máquina que renderiza precisa das skills oficiais da HeyGen (`npx skills add heygen-com/hyperframes`).

## Portões

- **Na prévia:** [portão 3, animação](../qualidade/3-animacao.md). Nenhuma camada abaixo de 3, e a camada Conceito também conta.
- **Depois do render:** [portão 4](../qualidade/4-render.md), com `python ferramentas/conferir-render.py <video> --capturas <peça>/revisao`.

## Regras da marca que pesam aqui

Leia `marcas/<marca>/regras.md`. Quando a regra da marca e a da skill brigarem, vale a da marca.
