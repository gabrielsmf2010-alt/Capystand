const meusJogos = carregarBiblioteca();
const gradeBib = document.getElementById("grade-biblioteca");
const avisoVazia = document.getElementById("biblioteca-vazia");

if (meusJogos.length === 0) {
  avisoVazia.hidden = false;
} else {
  gradeBib.innerHTML = meusJogos.map(jogo => `
    <article class="cartao-jogo">
      <div class="galeria-jogo">
        <div class="faixa-imagens">
          <img src="${jogo.capa}" alt="${jogo.nome}" class="ativo">
        </div>
      </div>
      <h3 class="nome-jogo">${jogo.nome}</h3>
      <p class="resumo-jogo">${jogo.empresa} • ${jogo.categoria}</p>
      <div class="botoes-compra">
        <button type="button" class="botao-comprar" onclick="alert('Iniciando ${jogo.nome}...')">Jogar Agora</button>
      </div>
    </article>
  `).join("");
}
