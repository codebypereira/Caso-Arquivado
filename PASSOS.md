# Caso Arquivado: construção passo a passo

A pasta `caso-arquivado-completo` tem a versão final, que serve de referência.
Esta pasta é onde vamos construindo, um passo de cada vez.

## Como testar no PC

1. Abre um terminal nesta pasta (no Explorador: botão direito, "Abrir no Terminal").
2. Corre `python -m http.server 8000`.
3. Abre `http://localhost:8000` no Chrome e autoriza a câmara.
4. Mostra uma das provas (`prova-a-cena.png`, `prova-b-bilhete.png`, `prova-c-mapa.png`) à webcam (impressa ou aberta no ecrã do telemóvel).

Nota: é preciso usar o servidor. Se abrires o `index.html` com duplo clique, a câmara não funciona.

## Passo 1: reconhecer uma prova (FEITO)

Objetivo: provar que o telemóvel/PC reconhece a fotografia da cena do crime e mostra algo 3D por cima.

Ficheiros:
- `index.html`: a página (tem só ~25 linhas e está comentada).
- `prova-a-cena.png`: a imagem que a câmara procura.
- `targets.mind`: a mesma imagem "compilada" para o MindAR. Fez-se no compilador online:
  https://hiukim.github.io/mind-ar-js-doc/tools/compile
- `libs/`: as bibliotecas A-Frame e MindAR (guardadas na pasta para não depender da internet).

O que se vê: um cubo vermelho a rodar em cima da fotografia.

Conceitos:
- `a-scene mindar-image="imageTargetSrc: targets.mind"` liga a câmara e diz que imagens procurar.
- `mindar-image-target="targetIndex: 0"` é a 1.ª imagem do `.mind`. O que estiver lá dentro aparece em cima dela.
- As medidas contam a largura da imagem como 1, e o centro da imagem é `0 0 0`.
- O atributo `animation` faz o cubo rodar (é uma "transformação", um dos requisitos).

## Passo 2: as 3 provas (FEITO)

Objetivo: a câmara reconhece as 3 provas e cada uma mostra um conteúdo diferente.

- `targets.mind` tem agora as 3 imagens. No compilador online arrastam-se as 3 de uma vez, **por esta ordem**:
  cena (0), bilhete (1), mapa (2). A ordem decide o `targetIndex`.
- Prova A (0): o astrolábio roubado (dois anéis dourados, `a-torus`) a rodar sobre a vitrine vazia.
- Prova B (1): um retângulo roxo meio transparente (`a-plane` com `opacity`). No passo 5 vira a tinta invisível.
- Prova C (2): três esferas nos locais do percurso: Museu, Hotel Central e Cais.
- Acrescentámos luzes (`a-light`) para os objetos 3D terem volume.

Conceitos:
- Cada prova é um `a-entity mindar-image-target` com o seu `targetIndex`.
- Para pôr algo num sítio da imagem: `position="x y z"`. O x vai de -0.5 (esquerda) a 0.5 (direita),
  o y é positivo para cima, e o z é a altura acima do papel.
- Podemos agrupar objetos dentro de um `a-entity` e animar o grupo todo (é o que faz o astrolábio).

## Passo 3: o suspeito em 3D a andar no mapa (FEITO)

Objetivo: usar um modelo 3D em GLB com animação (requisito do enunciado) e movê-lo pelo mapa.

Ficheiros novos:
- `suspeito.glb`: o modelo do suspeito (CesiumMan, © Cesium, licença CC BY 4.0, dos exemplos glTF da Khronos).
  Pôr nos créditos do relatório.
- `libs/aframe-extras-7.2.0.min.js`: traz o `animation-mixer`, que toca a animação de andar que vem dentro do GLB.

O que mudou no `index.html`:
- `a-assets` com um `a-asset-item`: carrega o GLB uma vez, no início, com o id `mdl-suspeito`.
- Na prova C, uma entidade com `gltf-model="#mdl-suspeito"`, `scale` (tamanho) e `rotation` (de perfil).
- `animation-mixer`: o boneco mexe as pernas.
- Dois `animation` encadeados: `animation__ida` (Museu → Hotel) e `animation__fim` (Hotel → Cais).
  Cada um começa quando o outro acaba (`startEvents: animationcomplete__...`), por isso ficam em ciclo.
  O primeiro também começa com `model-loaded`, que é quando o modelo acaba de carregar.

Conceitos:
- Um mesmo elemento pode ter várias animações se tiverem nomes diferentes (`animation__nome`).
- Se um modelo não aparecer, quase sempre é o tamanho: experimentar `scale` 1, 0.1 ou 0.01.

## Passo 4: tocar nas pistas da cena do crime (FEITO)

Objetivo: a primeira interação. Na prova A há 3 círculos vermelhos sobre os objetos da foto
(lanterna, molde de cera, pegadas). Ao tocar num, aparece um cartão com a pista e o círculo fica verde.

Ficheiros novos:
- `app.js`: o nosso primeiro JavaScript. Cria o componente `pista`.
- `pista-lanterna.png`, `pista-cera.png`, `pista-pegadas.png`: os cartões com o texto de cada pista.

O que mudou no `index.html`:
- A câmara ganhou `cursor="rayOrigin: mouse"`: deteta toques/cliques no ecrã sobre objetos 3D.
- `raycaster="objects: .clicavel; far: 100000"`: só testa objetos com a classe `clicavel`.
  O `far` alto é obrigatório porque o MindAR põe as provas a mais de 1000 unidades da câmara.
- 3 `a-circle` com `class="clicavel"` e `pista="imagem: #img-pista-..."`.
- Um `a-image` com id `cartao-pista`, escondido (`visible="false"`), onde aparece a pista tocada.

Conceitos:
- Um **componente** do A-Frame (`AFRAME.registerComponent`) é um comportamento que usamos como atributo no HTML.
  O `schema` diz que dados recebe (aqui, a imagem), e o `init` corre quando o elemento é criado.
- O evento `click` funciona tanto com o rato como com o dedo no telemóvel.
- O texto das pistas está em imagens (PNG) porque o texto 3D do A-Frame não mostra bem os acentos.

## Passo 5: lanterna UV e depoimento (FEITO)

Objetivo: duas interações novas na prova B, com botões no ecrã, e o áudio (um dos tipos de multimédia).

Ficheiro novo:
- `tinta-invisivel.png`: a mensagem escrita a "tinta invisível" (roxo brilhante, fundo transparente).

O que mudou:
- `index.html`: um `div` com 2 botões (`hidden` no início) e um bocado de CSS num `<style>`.
  Na prova B, o retângulo roxo deu lugar a um véu escuro (`luz-uv`) e à imagem da tinta, ambos com `opacity="0"`.
- `app.js`:
  - componente `mostrar-botoes`: mostra os botões com o evento `targetFound` do MindAR e esconde com `targetLost`;
  - `alternarUV()`: liga/desliga a lanterna, animando a opacidade da tinta (0 → 1) e do véu;
  - `ouvirDepoimento()`: o browser lê o depoimento em voz alta com `speechSynthesis` (Web Speech API), em `pt-PT`.

Conceitos:
- Botões HTML normais podem ficar por cima da câmara (`position: fixed`).
- `setAttribute('animation', {...})` cria uma animação a partir do JavaScript.
- A voz depende do telemóvel: se não tiver voz pt-PT, usa outra voz portuguesa ou a predefinida.
  No relatório, podem dizer que numa versão final gravariam uma voz real em MP3.

## Passo 6: ecrã inicial, interface e acusação (FEITO)

Objetivo: transformar os testes numa experiência completa, com início, ajuda e final.

Ficheiro novo:
- `estilo.css`: todo o estilo da interface (o `style` que estava no `index.html` passou para aqui).

O que mudou:
- **Ecrã inicial** com a história e o botão "Abrir o processo". A câmara só liga quando se carrega nele
  (`autoStart: false` no `a-scene` e `start()` no `app.js`). Isto também ajuda no telemóvel, que pede um toque
  antes de deixar usar câmara e som.
- **Dica** "Aponta a câmara para uma das provas", que desaparece quando uma prova é vista.
- **Uma barra por prova**: texto de ajuda na cena e no mapa, os 2 botões no bilhete.
  O componente `mostrar-botoes` passou a ser usado nas 3 provas.
- **Botão Acusar** sempre no topo. Abre uma janela (`dialog`) com os 3 suspeitos.
  A acusação certa mostra "Caso resolvido!"; uma errada mostra uma dica.

Conceitos:
- O evento `arReady` do MindAR avisa quando a câmara está pronta.
- `dialog` é uma janela do próprio HTML: abre-se com `showModal()` e fecha-se com `close()`.
- No `app.js`, os botões dos suspeitos são criados com `document.createElement` a partir de uma lista (`SUSPEITOS`).

Com este passo, a experiência cumpre todos os requisitos do enunciado.

## Próximos passos

7. Testar no telemóvel, publicar no GitHub Pages, vídeo e relatório.
