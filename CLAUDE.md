# Caso Arquivado

Projeto final da UC de Realidade Virtual e Aumentada (CTeSP DTAM, 2026/27, 50% da nota).
Trabalho de grupo de 2 estudantes. Entrega: **10 de janeiro de 2027, 18h00, no Moodle**.

## O que é

Experiência de RA no browser do telemóvel, em forma de mistério. Em 1987, o astrolábio do Museu do Mar
de Vila do Sal (vila inventada) desapareceu. O utilizador aponta a câmara para 3 provas impressas, descobre
pistas escondidas e acusa um de 3 suspeitos. Culpado: Duarte Leal.

## Tecnologia

- MindAR 1.2.5 (reconhecimento de imagem) + A-Frame 1.5.0 (cena 3D) + JavaScript simples.
- Bibliotecas guardadas em `libs/` (não usar CDN: a demo tem de funcionar sem depender da internet).
- Publicado no GitHub Pages: https://codebypereira.github.io/Caso-Arquivado/ (a câmara exige HTTPS).
- Testar no PC: `python -m http.server 8000` na pasta e abrir `http://localhost:8000`.

## Marcadores (`targets.mind`)

A ordem das imagens no `.mind` define o `targetIndex`. Não mudar a ordem:

| Índice | Imagem | Conteúdo |
| --- | --- | --- |
| 0 | `prova-a-cena.png` | Cena do crime: astrolábio a rodar, pistas para tocar |
| 1 | `prova-b-bilhete.png` | Bilhete: tinta invisível (lanterna UV) e depoimento em áudio |
| 2 | `prova-c-mapa.png` | Mapa: suspeito em GLB a andar Museu → Hotel Central → Cais |

Coordenadas no cartão: largura = 1, centro = `0 0 0`, x de -0.5 a 0.5, y positivo para cima, z = altura acima do papel.
Locais no mapa: Museu `-0.3 0.263`, Hotel Central `-0.075 -0.05`, Cais `0.262 -0.312`.

## Como trabalhamos

- Construímos **passo a passo**, para percebermos o código. O plano e o estado de cada passo estão em `PASSOS.md`.
- Existe uma versão completa só como referência (fora deste repositório). Não copiar tudo de uma vez.
- Manter o código **simples, ao nível de estudantes**: poucos ficheiros, comentários em português, sem frameworks extra.
- Cumprir o enunciado: 2+ marcadores, 1+ modelo GLB, animações, 2+ tipos de multimédia, 3+ interações, UI para telemóvel.
- Escrever em português de Portugal.

## Problemas conhecidos

- Para tocar em objetos 3D, a câmara precisa de `raycaster="objects: .clicavel; far: 100000"`, porque o MindAR
  coloca os alvos a mais de 1000 unidades da câmara (o alcance normal do raycaster).
- As animações de um GLB precisam do `animation-mixer` do aframe-extras.
- Se mudar uma imagem de prova, recompilar o `.mind` em https://hiukim.github.io/mind-ar-js-doc/tools/compile, na mesma ordem.
