// Caso Arquivado - JavaScript do projeto
// Aqui criamos "componentes": comportamentos novos que depois usamos como atributos no HTML.

// Componente "pista": quando se toca no objeto, mostra o cartão com a pista
// e o círculo fica verde (para sabermos que essa pista já foi vista).
// Uso no HTML: <a-circle class="clicavel" pista="imagem: #img-pista-cera">
AFRAME.registerComponent('pista', {
  schema: {
    imagem: { type: 'string' } // id da imagem do cartão a mostrar
  },

  init: function () {
    this.el.addEventListener('click', () => {
      const cartao = document.getElementById('cartao-pista');
      cartao.setAttribute('src', this.data.imagem); // troca a imagem do cartão
      cartao.setAttribute('visible', true);         // mostra o cartão
      this.el.setAttribute('color', 'green');       // marca a pista como vista
    });
  }
});

// Componente "mostrar-botoes": mostra um painel de botões (HTML) só enquanto a câmara vê esta prova.
// O MindAR lança os eventos "targetFound" (encontrou a imagem) e "targetLost" (perdeu a imagem).
// Uso no HTML: <a-entity mindar-image-target="targetIndex: 1" mostrar-botoes="painel: botoes-bilhete">
AFRAME.registerComponent('mostrar-botoes', {
  schema: {
    painel: { type: 'string' } // id do div com os botões
  },

  init: function () {
    const painel = document.getElementById(this.data.painel);
    this.el.addEventListener('targetFound', () => { painel.hidden = false; });
    this.el.addEventListener('targetLost', () => { painel.hidden = true; });
  }
});

// Lanterna UV: liga/desliga. Quando liga, escurece o bilhete e faz aparecer a tinta invisível.
let uvLigada = false;

function alternarUV() {
  uvLigada = !uvLigada;                 // troca entre ligada e desligada
  const valor = uvLigada ? 1 : 0;       // 1 = visível, 0 = invisível

  // "animation" muda a opacidade aos poucos, em vez de aparecer de repente
  document.getElementById('tinta').setAttribute('animation',
    { property: 'material.opacity', to: valor, dur: 1500 });
  document.getElementById('luz-uv').setAttribute('animation',
    { property: 'material.opacity', to: valor * 0.85, dur: 800 });

  document.getElementById('btn-uv').textContent = uvLigada ? '🔦 Desligar UV' : '🔦 Lanterna UV';
}

// Depoimento: o telemóvel lê o texto em voz alta (Web Speech API, já vem no browser).
const DEPOIMENTO = 'Chamo-me Tomás Rocha e sou pescador. Um senhor de Lisboa pagou-me para levar uma caixa no meu barco. '
  + 'Disse-me para esperar no cais às onze. Ele só chegou quase à meia-noite, com uns sapatos finos todos molhados.';

function ouvirDepoimento() {
  speechSynthesis.cancel();                            // pára se já estiver a falar
  const fala = new SpeechSynthesisUtterance(DEPOIMENTO);
  fala.lang = 'pt-PT';                                 // voz em português de Portugal (se o telemóvel tiver)
  speechSynthesis.speak(fala);
}

// Ligar os botões às funções, quando a página acabar de carregar
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-uv').onclick = alternarUV;
  document.getElementById('btn-depoimento').onclick = ouvirDepoimento;
});
