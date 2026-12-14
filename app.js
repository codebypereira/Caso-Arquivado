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
// Também esconde a dica "Aponta a câmara..." enquanto se vê uma prova.
// Uso no HTML: <a-entity mindar-image-target="targetIndex: 1" mostrar-botoes="painel: botoes-bilhete">
AFRAME.registerComponent('mostrar-botoes', {
  schema: {
    painel: { type: 'string' } // id do div com os botões
  },

  init: function () {
    const painel = document.getElementById(this.data.painel);
    const dica = document.getElementById('dica');
    this.el.addEventListener('targetFound', () => { painel.hidden = false; dica.hidden = true; });
    this.el.addEventListener('targetLost', () => { painel.hidden = true; dica.hidden = false; });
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

// Acusação: os 3 suspeitos e quem é o culpado
const SUSPEITOS = [
  { id: 'helena', nome: 'Helena Vaz', info: 'Curadora do museu. Tinha as chaves da sala.' },
  { id: 'tomas', nome: 'Tomás Rocha', info: 'Pescador. Foi visto no cais nessa noite.' },
  { id: 'duarte', nome: 'Duarte Leal', info: 'Colecionador de Lisboa, hospedado no Hotel Central.' }
];
const CULPADO = 'duarte';

// Abre a janela com um botão por suspeito
function abrirAcusacao() {
  const lista = document.getElementById('lista-suspeitos');
  lista.innerHTML = '';                       // limpa a lista antes de a criar
  SUSPEITOS.forEach((s) => {
    const botao = document.createElement('button');
    botao.className = 'suspeito';
    botao.innerHTML = s.nome + '<span>' + s.info + '</span>';
    botao.onclick = () => acusar(s.id);
    lista.appendChild(botao);
  });
  document.getElementById('janela-acusacao').showModal();
}

// Mostra o final: certo ou errado
function acusar(id) {
  document.getElementById('janela-acusacao').close();
  if (id === CULPADO) {
    document.getElementById('final-titulo').textContent = 'Caso resolvido!';
    document.getElementById('final-texto').textContent =
      'Foi o Duarte Leal: as iniciais D.L. na lanterna, os sapatos finos e a assinatura "D." na tinta invisível apontam para ele.';
  } else {
    document.getElementById('final-titulo').textContent = 'Acusação errada';
    document.getElementById('final-texto').textContent =
      'As provas não chegam para acusar esta pessoa. Volta a ver as pistas: quem assina "D."?';
  }
  document.getElementById('janela-final').showModal();
}

// Ligar os botões às funções, quando a página acabar de carregar
document.addEventListener('DOMContentLoaded', () => {
  const cena = document.querySelector('a-scene');

  document.getElementById('btn-uv').onclick = alternarUV;
  document.getElementById('btn-depoimento').onclick = ouvirDepoimento;
  document.getElementById('btn-acusar').onclick = abrirAcusacao;
  document.getElementById('btn-cancelar').onclick = () => document.getElementById('janela-acusacao').close();
  document.getElementById('btn-fechar-final').onclick = () => document.getElementById('janela-final').close();

  // Botão do ecrã inicial: liga a câmara (o MindAR só começa aqui, por causa do autoStart: false)
  document.getElementById('btn-iniciar').onclick = () => {
    document.getElementById('btn-iniciar').textContent = 'A abrir a câmara…';
    cena.systems['mindar-image-system'].start();
  };

  // Quando a câmara está pronta ("arReady"), esconde o ecrã inicial e mostra a interface
  cena.addEventListener('arReady', () => {
    document.getElementById('ecra-inicial').hidden = true;
    document.getElementById('dica').hidden = false;
    document.getElementById('btn-acusar').hidden = false;
  });
});
