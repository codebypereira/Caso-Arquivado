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
