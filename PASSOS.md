# Caso Arquivado: construção passo a passo

A pasta `caso-arquivado-completo` tem a versão final, que serve de referência.
Esta pasta é onde vamos construindo, um passo de cada vez.

## Como testar no PC

1. Abre um terminal nesta pasta (no Explorador: botão direito, "Abrir no Terminal").
2. Corre `python -m http.server 8000`.
3. Abre `http://localhost:8000` no Chrome e autoriza a câmara.
4. Mostra a imagem `prova-a-cena.png` à webcam (impressa ou aberta no ecrã do telemóvel).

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

## Próximos passos

2. As 3 provas: compilar as 3 imagens num só `targets.mind` e pôr conteúdo diferente em cada uma.
3. O modelo GLB do suspeito a andar no mapa.
4. Tocar nas pistas da cena do crime.
5. A lanterna UV e o depoimento em áudio.
6. Ecrã inicial, botões e acusação.
7. Testar no telemóvel, publicar no GitHub Pages, vídeo e relatório.
