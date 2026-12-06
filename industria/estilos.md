# Os estilos: o mundo visual de cada peça

> Indústria v2 (05/12/2026). A etapa 8 escolhe um estilo para cada peça, ou mistura dois. **Nenhum estilo é o padrão.** Dentro de um lote, as peças não repetem o mesmo estilo (regra 13 da Kalli, e a mesma ideia vale para qualquer marca).
>
> A identidade da marca é a base em todos: as cores dela predominam, e o símbolo e a assinatura aparecem. Por cima dessa base, cada estilo traz as cores, as fontes, os traços e as imagens dele (`marcas/<marca>/visual.md`).

## Como escolher

**Antes do estilo, leia a história da peça:** a lição, o gancho e o ponto alto do roteiro. Ela escolhe o estilo, e não o contrário.

| Se a peça é sobre... | Comece por |
|---|---|
| Uma notícia, um fato do mercado, "o que está acontecendo" | **B · Colagem de notícia** |
| Uma cena da vida do corretor (a placa, o sábado, o cliente no sofá) | **A · Cinema documental** ou **F · Feito à mão** |
| Um lugar (o bairro, a praia, a cidade, o prédio) | **E · Maquete isométrica** |
| Um número, uma conta, uma comparação | **H · Dados que se desenham** |
| O produto funcionando (a resposta, o aviso, a lista) | **C · Produto premium** |
| Uma frase forte, uma virada, um "você já ouviu isso" | **D · Tipografia cinética** |
| O momento herói (a revelação, a assinatura) | **G · 3D no pico**, dentro de qualquer outro |

**A tela do app é prova, não cenário.** Ela entra no ponto em que a história precisa provar que a Kalli faz aquilo, em geral perto do fim. Uma peça inteira passada dentro da tela do celular é o formato antigo.

---

## A · Cinema documental

- **Como fica:** barras de cinema (letterbox), grão de filme, luz quente ou fria marcada (teal e laranja), cortes de 1 quadro preto como pontuação e um mundo novo a cada frase. Foto de banco tratada como fotograma.
- **Combina com:** histórias com tempo e lugar. "Sábado, 16h40, ele parou na frente da placa."
- **Fontes:** uma serifada grande para a frase (Instrument Serif, que já está no kit) e uma sem serifa pequena para a hora e o lugar.
- **Som:** cama de ambiente real (rua, praia, estrada; Openverse CC0), *whoosh* a cada mundo novo, um impacto grave no ponto alto e silêncio antes do pedido.
- **Ler:** `motion-video-director` §14 B, `color-motion` (gradação), `shot-composition` (câmera).

## B · Colagem de notícia

- **Como fica:**
  - papel, recorte e fita;
  - manchete recortada, com marca-texto amarelo, círculo de caneta e meio-tom (halftone);
  - a foto em preto e branco com uma cor só (*spot color*);
  - sombra de folha (gobo) e caixa de seleção de programa de design em volta da palavra.
- **Combina com:** fatos do mercado, mudanças (juros, temporada, portal novo) e "você viu isso?".
- **Fontes:** uma bem pesada e gasta (Archivo Black, ou uma display do Fontshare), letra de máquina e uma manuscrita para a anotação.
- **Som:** papel rasgando e amassando, fita, carimbo, caneta riscando e tique de relógio.
- **Imagem real:** a notícia é recriada por nós (manchete reescrita, foto de banco). Print de portal de notícia tem dono. A fonte da notícia vai na tela.
- **Ler:** `motion-video-director` §5 e §14 B, `image`.

## C · Produto premium

- **Como fica:**
  - a tela do app flutuando em 3D (inclinada 10 a 25°, com espessura e sombra);
  - vidro desfocado, profundidade de campo e o cursor clicando;
  - a janela que sai do celular como um card;
  - o celular de linha que vira desenho e a câmera que atravessa a tela.
- **Combina com:** o momento em que a Kalli resolve: a resposta chegando, o aviso "Eu vou" e a lista de conversas.
- **Fontes:** a sem serifa da marca (Archivo e Inter), com contraste só de tamanho.
- **Som:** cliques de vidro, varredura tonal nos zooms, **os dois bipes de 880 Hz do próprio app** no aviso e um impacto limpo com cauda de eco na assinatura.
- **Ler:** `motion-video-director` §11 e §14 C, `threejs-animation`, `shot-composition`.

## D · Tipografia cinética

- **Como fica:**
  - a palavra gigante cortada pela borda do quadro e o eco da palavra com rastro de movimento;
  - a troca de palavra no mesmo lugar ("tá saindo bastante" → "6 perguntaram");
  - letras que se embaralham e decodificam;
  - fundo que alterna claro e escuro a cada corte;
  - cards em fila, seguindo uma curva atrás da palavra.
- **Combina com:** frases de virada, objeções e o "você já ouviu isso de todo corretor".
- **Fontes:** uma display geométrica forte (do Fontshare: Satoshi, General Sans ou Clash Display; conferir a licença) e um acento de outra cor.
- **Som:** *whoosh-pop* curto em cada palavra-chave, riser antes da virada e grave na batida. As palavras de enchimento ficam sem som.
- **Ler:** `kinetic-typography`, `motion-video-director` §12 e §14 D, `beat-sync-editing`.

## E · Maquete isométrica

- **Como fica:**
  - a cidade em 2,5D, com as ruas, a praia e os prédios se montando bloco a bloco;
  - o pino do imóvel caindo e a câmera flutuando devagar;
  - o corte explodido de uma casa.
- **Combina com:** bairro, cidade, "quem vem de fora", rota e temporada. **É o estilo mais natural para imóvel.**
- **Cores:** a base escura da marca com blocos em tons claros e o lima só no imóvel em foco.
- **Som:** blocos encaixando (madeira ou plástico), ambiente leve da cidade e um *ding* no pino.
- **Ler:** `isometric-animation`, `svg-animation`.

## F · Feito à mão

- **Como fica:** traço de caneta que se desenha, papel de caderno, setas e círculos à mão e personagem simples de traço.
- **Combina com:** explicação do erro do corretor e "olha o que acontece quando...".
- **Fontes:** uma manuscrita (Caveat Brush, Permanent Marker) com a sem serifa da marca.
- **Som:** caneta no papel, folha virando e risco.
- **Ler:** `whiteboard-animation`, `svg-animation`.

## G · 3D no pico

- **Não é um estilo inteiro, é um momento.** O celular gira e revela a tela, o símbolo da Kalli é extrudado e a câmera atravessa a tela. **No máximo uma batida 3D a cada 5 a 10 s.**
- **Som:** riser, impacto grave e silêncio.
- **Ler:** `motion-video-director` §11, `threejs-animation`, `logo-animation`.

## H · Dados que se desenham

- **Como fica:** o número contando, a barra crescendo, a linha se desenhando e o relógio girando. "6 perguntaram, 2 querem visitar" vira um gráfico que nasce.
- **Combina com:** contas, comparações e o "quanto custa ficar sem".
- **Regra:** número só com fonte. Conta é conta, nunca fato, e o "(exemplo)" aparece na tela.
- **Som:** tique a cada número que rola e um grave no número final.
- **Ler:** `diagram-animation`, `motion-video-director` §12 (contador).

---

## O que vale em todos

- **Intensidade:** a Kalli explica produto e vende confiança, então trabalha entre 3 e 4 na escala do `motion-video-director` §4. Num pico, sobe para 5 por 1 ou 2 s.
- **3 camadas de movimento:** principal, apoio e ambiente (`animation-principles`). Não pode haver só uma coisa se mexendo.
- **Um movimento de câmera por batida** (`shot-composition`).
- **Até 2 famílias de fonte por peça, mais um acento manuscrito.** A peça pode trocar de família em relação à anterior.
- **O mapa de som (etapa 8)** diz o som de cada acontecimento. O som marca **as mudanças**: mundo novo, revelação, clique. Não marca cada palavra.
