function desenharCarrinho() {
  const carrinho = carregarCarrinho();
  const lista = document.getElementById("lista-carrinho");
  const avisoVazio = document.getElementById("carrinho-vazio");
  const subEl = document.getElementById("subtotal-carrinho");
  const totalEl = document.getElementById("total-carrinho");

  atualizarBadgeCarrinho();

  if (carrinho.length === 0) {
    lista.innerHTML = "";
    avisoVazio.hidden = false;
    subEl.textContent = formatarMoeda(0);
    totalEl.textContent = formatarMoeda(0);
    return;
  }

  avisoVazio.hidden = true;
  lista.innerHTML = carrinho.map(item => `
    <article class="item-carrinho">
      <img src="${item.capa}" alt="${item.nome}">
      <div class="item-carrinho-info">
        <a href="JOGO.HTML?id=${item.id}" class="item-carrinho-titulo">${item.nome}</a>
        <span class="item-carrinho-meta">${item.empresa} • ${item.categoria}</span>
      </div>
      <div>
        <strong>${formatarMoeda(item.preco)}</strong><br>
        <button type="button" class="btn-link-remover" data-id="${item.id}">Remover</button>
      </div>
    </article>
  `).join("");

  lista.querySelectorAll(".btn-link-remover").forEach(btn => {
    btn.addEventListener("click", () => {
      const filtrado = carregarCarrinho().filter(i => i.id != btn.dataset.id);
      salvarCarrinho(filtrado);
      desenharCarrinho();
    });
  });

  const soma = carrinho.reduce((acc, item) => acc + Number(item.preco), 0);
  subEl.textContent = formatarMoeda(soma);
  totalEl.textContent = formatarMoeda(soma);
}

document.getElementById("btn-limpar")?.addEventListener("click", () => {
  salvarCarrinho([]);
  desenharCarrinho();
});

document.getElementById("btn-finalizar")?.addEventListener("click", () => {
  const itens = carregarCarrinho();
  if (itens.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const bibAtual = carregarBiblioteca();
  itens.forEach(jogo => {
    if (!bibAtual.some(b => b.id == jogo.id)) {
      bibAtual.push(jogo);
    }
  });

  salvarBiblioteca(bibAtual);
  salvarCarrinho([]);
  alert("Compra concluída! Os jogos foram adicionados à sua Biblioteca.");
  window.location.href = "BIBLIOTECA.HTML";
});

desenharCarrinho();
