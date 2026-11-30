if (sessionStorage.getItem(CHAVE_SESSAO) !== "true") {
  window.location.href = "login-dev.html";
}

const form = document.getElementById("form-cadastro-jogo");
const inputImagem = document.getElementById("cad-imagem");
const previewImg = document.getElementById("img-preview-jogo");
const previewTexto = document.getElementById("texto-preview-vazio");
const msgSucesso = document.getElementById("mensagem-sucesso-cadastro");

let imagemBase64 = "";
let editandoId = null;

function atualizarPreview(src) {
  previewImg.src = src || "";
  previewImg.hidden = !src;
  previewTexto.hidden = Boolean(src);
}

function resetarFormulario() {
  editandoId = null;
  imagemBase64 = "";
  form.reset();
  document.getElementById("cad-desconto").value = 0;
  atualizarPreview("");
  inputImagem.required = true;
  document.getElementById("titulo-formulario-dev").textContent = "Cadastrar Novo Título";
  document.getElementById("btn-publicar-jogo").textContent = "Publicar Jogo na Loja";
  document.getElementById("btn-cancelar-edicao").hidden = true;
}

inputImagem.addEventListener("change", () => {
  const arquivo = inputImagem.files[0];
  if (!arquivo) return;

  const reader = new FileReader();
  reader.onload = () => {
    imagemBase64 = reader.result;
    atualizarPreview(imagemBase64);
  };
  reader.readAsDataURL(arquivo);
});


function listarJogosDev() {
  const jogos = carregarJogos();
  const lista = document.getElementById("lista-jogos-cadastrados");
  document.getElementById("total-jogos-cadastrados").textContent = jogos.length;

  if (jogos.length === 0) {
    lista.innerHTML = `<p>Nenhum jogo cadastrado no catálogo.</p>`;
    return;
  }

  lista.innerHTML = [...jogos].reverse().map(jogo => {
    const desc = Number(jogo.desconto) || 0;
    const precoFinal = calcularPrecoFinal(jogo);
    const infoPreco = desc > 0
      ? `${formatarMoeda(precoFinal)} (-${desc}% de ${formatarMoeda(jogo.preco)})`
      : formatarMoeda(jogo.preco);

    return `
      <article class="dev-item">
        <img src="${jogo.capa}" alt="${jogo.nome}" class="dev-thumb">
        <div class="dev-info">
          <strong>${jogo.nome}</strong>
          <span>${jogo.empresa} • ${jogo.categoria}</span>
          <small>${infoPreco}</small>
        </div>
        <div class="dev-actions">
          <button type="button" class="btn-edit" data-id="${jogo.id}">Editar</button>
          <button type="button" class="btn-del" data-id="${jogo.id}">Excluir</button>
        </div>
      </article>
    `;
  }).join("");

  lista.querySelectorAll(".btn-edit").forEach(btn => {
    btn.addEventListener("click", () => {
      const jogo = carregarJogos().find(j => j.id == btn.dataset.id);
      if (!jogo) return;

      editandoId = jogo.id;
      document.getElementById("cad-nome").value = jogo.nome;
      document.getElementById("cad-empresa").value = jogo.empresa;
      document.getElementById("cad-categoria").value = jogo.categoria;
      document.getElementById("cad-preco").value = jogo.preco;
      document.getElementById("cad-desconto").value = jogo.desconto || 0;

      imagemBase64 = jogo.capa;
      atualizarPreview(imagemBase64);
      inputImagem.required = false;

      document.getElementById("titulo-formulario-dev").textContent = `Editando: ${jogo.nome}`;
      document.getElementById("btn-publicar-jogo").textContent = "Salvar Alterações";
      document.getElementById("btn-cancelar-edicao").hidden = false;
      msgSucesso.hidden = true;
      form.scrollIntoView({ behavior: "smooth" });
    });
  });

  lista.querySelectorAll(".btn-del").forEach(btn => {
    btn.addEventListener("click", () => {
      const restantes = carregarJogos().filter(j => j.id != btn.dataset.id);
      salvarJogos(restantes);
      if (editandoId == btn.dataset.id) resetarFormulario();
      listarJogosDev();
    });
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("cad-nome").value.trim();
  const empresa = document.getElementById("cad-empresa").value.trim();
  const categoria = document.getElementById("cad-categoria").value;
  const preco = Number(document.getElementById("cad-preco").value);
  const desconto = Number(document.getElementById("cad-desconto").value) || 0;

  if (!nome || !empresa || !categoria || !imagemBase64) return;

  const jogos = carregarJogos();

  if (editandoId) {
    const index = jogos.findIndex(j => j.id == editandoId);
    if (index !== -1) {
      jogos[index] = {
        ...jogos[index],
        nome,
        empresa,
        categoria,
        preco,
        desconto,
        capa: imagemBase64,
        screenshots: jogos[index].capa === imagemBase64 ? jogos[index].screenshots : [imagemBase64]
      };
    }
    msgSucesso.textContent = `Jogo "${nome}" atualizado com sucesso!`;
  } else {
    const novoId = jogos.length > 0 ? Math.max(...jogos.map(j => j.id)) + 1 : 1;
    jogos.push({
      id: novoId,
      nome,
      empresa,
      categoria,
      preco,
      desconto,
      capa: imagemBase64,
      screenshots: [imagemBase64],
      descricao: `${nome}, desenvolvido por ${empresa} na categoria ${categoria}.`
    });
    msgSucesso.textContent = `Jogo "${nome}" publicado na Capystand!`;
  }

  salvarJogos(jogos);
  listarJogosDev();
  resetarFormulario();
  msgSucesso.hidden = false;
});

document.getElementById("btn-cancelar-edicao").addEventListener("click", resetarFormulario);

document.getElementById("btn-sair-dev").addEventListener("click", e => {
  e.preventDefault();
  sessionStorage.removeItem(CHAVE_SESSAO);
  window.location.href = "login-dev.html";
});

listarJogosDev();
