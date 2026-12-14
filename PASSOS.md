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

## Próximos passos

3. O modelo GLB do suspeito a andar no mapa.
4. Tocar nas pistas da cena do crime.
5. A lanterna UV e o depoimento em áudio.
6. Ecrã inicial, botões e acusação.
7. Testar no telemóvel, publicar no GitHub Pages, vídeo e relatório.
