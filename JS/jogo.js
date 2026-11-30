const params = new URLSearchParams(window.location.search);
const jogos = carregarJogos();
let indexAtual = jogos.findIndex(j => j.id == params.get("id"));
if (indexAtual === -1) indexAtual = 0;

const jogo = jogos[indexAtual];

if (jogo) {
  document.title = `CAPYSTAND | ${jogo.nome}`;
  document.getElementById("titulo-jogo").textContent = jogo.nome;
  document.getElementById("empresa-jogo").textContent = jogo.empresa;
  document.getElementById("descricao-jogo").textContent = jogo.descricao;
  document.getElementById("tag-categoria-jogo").textContent = jogo.categoria;
  const desc = Number(jogo.desconto) || 0;
  const precoBox = document.getElementById("preco-jogo");
  if (desc > 0) {
    precoBox.innerHTML = `
      <div class="promo-linha">
        <span class="desconto-badge">-${desc}%</span>
        <div>
          <small class="preco-riscado">${formatarMoeda(jogo.preco)}</small>
          <span>${formatarMoeda(calcularPrecoFinal(jogo))}</span>
        </div>
      </div>
    `;
  } else {
    precoBox.textContent = formatarMoeda(jogo.preco);
  }

  const imgPrincipal = document.getElementById("imagem-principal-jogo");
  const boxMiniaturas = document.getElementById("miniaturas-jogo");
  const galeria = jogo.screenshots?.length ? jogo.screenshots : [jogo.capa];

  imgPrincipal.src = galeria[0];
  boxMiniaturas.innerHTML = galeria.map(src => `<img src="${src}" alt="Print">`).join("");

  boxMiniaturas.querySelectorAll("img").forEach(thumb => {
    thumb.addEventListener("click", () => imgPrincipal.src = thumb.src);
  });

  document.getElementById("btn-comprar-agora").addEventListener("click", () => {
    adicionarItemCarrinho(jogo.id);
    window.location.href = "CARRINHO.HTML";
  });

  const btnAdd = document.getElementById("btn-add-carrinho");
  btnAdd.addEventListener("click", () => {
    adicionarItemCarrinho(jogo.id);
    btnAdd.textContent = "No carrinho ✓";
  });

  // navegar entre jogos
  document.getElementById("btn-jogo-anterior").addEventListener("click", () => {
    const prevIdx = (indexAtual - 1 + jogos.length) % jogos.length;
    window.location.href = `JOGO.HTML?id=${jogos[prevIdx].id}`;
  });

  document.getElementById("btn-proximo-jogo").addEventListener("click", () => {
    const nextIdx = (indexAtual + 1) % jogos.length;
    window.location.href = `JOGO.HTML?id=${jogos[nextIdx].id}`;
  });
}

// adicionar avaliacao na tela
document.getElementById("form-avaliacao")?.addEventListener("submit", e => {
  e.preventDefault();
  const autor = document.getElementById("autor-avaliacao").value.trim();
  const nota = document.getElementById("nota-avaliacao").value;
  const texto = document.getElementById("texto-avaliacao").value.trim();

  const card = document.createElement("article");
  card.className = "card-avaliacao";
  card.innerHTML = `
    <div class="topo-avaliacao">
      <strong>${autor}</strong>
      <span>${nota}</span>
    </div>
    <p>${texto}</p>
  `;

  document.getElementById("lista-avaliacoes").prepend(card);
  e.target.reset();
});
