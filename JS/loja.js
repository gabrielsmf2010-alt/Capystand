let catalogo = carregarJogos();
let categoriaFiltro = "todos";
let textoBusca = "";
let slideHero = 0;

function montarBlocoPreco(jogo) {
  const desc = Number(jogo.desconto) || 0;
  if (desc <= 0) {
    return `<div class="valor-jogo">${formatarMoeda(jogo.preco)}</div>`;
  }
  const final = calcularPrecoFinal(jogo);
  return `
    <div class="valor-jogo promo-linha">
      <span class="desconto-badge">-${desc}%</span>
      <div>
        <small class="preco-riscado">${formatarMoeda(jogo.preco)}</small>
        <span>${formatarMoeda(final)}</span>
      </div>
    </div>
  `;
}

function trocarImagemSuave(imgEl, novaSrc) {
  if (!imgEl || imgEl.getAttribute("src") === novaSrc) return;
  imgEl.classList.add("img-trocando");
  setTimeout(() => {
    imgEl.src = novaSrc;
    imgEl.classList.remove("img-trocando");
  }, 150);
}

function renderizarLoja() {
  const grade = document.getElementById("catalogo-jogos");
  const aviso = document.getElementById("aviso-sem-jogos");
  if (!grade) return;

  const termo = textoBusca.trim().toLowerCase();

  const filtrados = catalogo.filter(jogo => {
    const bateCat = categoriaFiltro === "todos" || jogo.categoria.toUpperCase() === categoriaFiltro.toUpperCase();
    const bateNome = !termo || jogo.nome.toLowerCase().includes(termo) || jogo.empresa.toLowerCase().includes(termo);
    return bateCat && bateNome;
  });

  grade.innerHTML = "";
  aviso.hidden = filtrados.length > 0;

  filtrados.forEach(jogo => {
    const imgs = jogo.screenshots?.length ? jogo.screenshots : [jogo.capa];
    let imgAtual = 0;

    const card = document.createElement("article");
    card.className = "cartao-jogo";
    card.innerHTML = `
      <div class="galeria-jogo">
        <div class="faixa-imagens">
          <a href="JOGO.HTML?id=${jogo.id}">
            <img src="${imgs[0]}" alt="${jogo.nome}" class="ativo">
          </a>
        </div>
      </div>
      <h3 class="nome-jogo"><a href="JOGO.HTML?id=${jogo.id}">${jogo.nome}</a></h3>
      <p class="resumo-jogo">${jogo.descricao}</p>
      ${montarBlocoPreco(jogo)}
      <div class="botoes-compra">
        <button type="button" class="botao-comprar">Comprar agora</button>
        <button type="button" class="botao-carrinho">Adicionar ao carrinho</button>
      </div>
    `;

    const imgEl = card.querySelector(".faixa-imagens img");
  
    card.addEventListener("mouseenter", () => {
      if (imgs.length <= 1) return;
      intervaloHover = setInterval(() => {
        imgAtual = (imgAtual + 1) % imgs.length;
        trocarImagemSuave(imgEl, imgs[imgAtual]);
      }, 1200);
    });

    card.addEventListener("mouseleave", () => {
      clearInterval(intervaloHover);
      imgAtual = 0;
      trocarImagemSuave(imgEl, imgs[0]);
    });

    card.querySelector(".botao-comprar").addEventListener("click", () => {
      adicionarItemCarrinho(jogo.id);
      window.location.href = "CARRINHO.HTML";
    });

    const btnAdd = card.querySelector(".botao-carrinho");
    btnAdd.addEventListener("click", () => {
      adicionarItemCarrinho(jogo.id);
      btnAdd.textContent = "Adicionado ✓";
    });

    grade.appendChild(card);
  });
}

function atualizarHero() {
  const emPromocao = catalogo.filter(j => (Number(j.desconto) || 0) > 0);
  const destaques = emPromocao.length > 0 ? emPromocao : catalogo.slice(0, 5);
  if (destaques.length === 0) return;

  if (slideHero >= destaques.length) slideHero = 0;
  if (slideHero < 0) slideHero = destaques.length - 1;

  const jogo = destaques[slideHero];
  const capa = document.getElementById("hero-capa");
  const printsBox = document.getElementById("hero-prints");
  if (!capa || !printsBox) return;

  const desc = Number(jogo.desconto) || 0;
  const precoFinal = calcularPrecoFinal(jogo);
  const badge = document.getElementById("hero-badge");
  const precoAntigo = document.getElementById("hero-preco-antigo");

  // 2. Troca suave na capa principal do carrossel
  trocarImagemSuave(capa, jogo.capa);
  capa.alt = jogo.nome;
  document.getElementById("hero-link-capa").href = `JOGO.HTML?id=${jogo.id}`;
  document.getElementById("hero-titulo").textContent = jogo.nome;
  document.getElementById("hero-empresa").textContent = `${jogo.empresa} • ${jogo.categoria}`;
  document.getElementById("hero-preco-novo").textContent = formatarMoeda(precoFinal);

  if (desc > 0) {
    badge.hidden = false;
    badge.textContent = `-${desc}%`;
    precoAntigo.hidden = false;
    precoAntigo.textContent = formatarMoeda(jogo.preco);
  } else {
    badge.hidden = true;
    precoAntigo.hidden = true;
  }

  const fotos = jogo.screenshots?.length ? jogo.screenshots : [jogo.capa];
  printsBox.innerHTML = fotos.slice(0, 4).map(src => `<img src="${src}" alt="Preview">`).join("");

  // 3. Troca suave ao passar o mouse nas miniaturas
  printsBox.querySelectorAll("img").forEach(thumb => {
    thumb.addEventListener("mouseenter", () => trocarImagemSuave(capa, thumb.getAttribute("src")));
    thumb.addEventListener("mouseleave", () => trocarImagemSuave(capa, jogo.capa));
  });

  document.getElementById("hero-btn-comprar").onclick = () => {
    adicionarItemCarrinho(jogo.id);
    window.location.href = "CARRINHO.HTML";
  };
}

document.getElementById("filtro-categoria")?.addEventListener("change", e => {
  categoriaFiltro = e.target.value;
  renderizarLoja();
});

document.getElementById("pesquisa-jogos")?.addEventListener("input", e => {
  textoBusca = e.target.value;
  renderizarLoja();
});

document.getElementById("hero-prev")?.addEventListener("click", () => {
  slideHero--;
  atualizarHero();
});

document.getElementById("hero-next")?.addEventListener("click", () => {
  slideHero++;
  atualizarHero();
});

renderizarLoja();
atualizarHero();
