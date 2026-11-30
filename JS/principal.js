logado = false;
aluno = false;

//filtros
let categoriaFiltro = "todos";
let textoBusca = "";

const filtocat = document.getElementById("filtro-categoria"); 
const pesqu = document.getElementById("pesquisa-jogos"); 
const btnvoloja = document.getElementById("btn-voltar-loja");
const btndelogu = document.getElementById("btn-entraru");
const btnvolt = document.getElementById("link-voltar");
const btncarr = document.getElementById("voltar-carrinho");
const btnconti = document.getElementById("continuar-comprando");


//botoes da barra de cima pra aperta
const btnlogo = document.getElementById("pglogo");
const btnlog = document.getElementById("pglog");
const btnlja = document.getElementById("pglja");
const btnbbl = document.getElementById("pgbbl");
const btncar = document.getElementById("pgcar");
const btnldv = document.getElementById("pgldv");


//secoes do site
const secaoLoja = document.getElementById("Loja-inicial");
const secaoBiblioteca = document.getElementById("biblioteca");
const secaoCarrinho = document.getElementById("carrinho");
const secaoLoginDev = document.getElementById("login-de-dev");
const secaologin = document.getElementById("login-normal");
const secaojogo = document.getElementById("pagina-do-jogo");
const secaodev = document.getElementById("area-do-dev");
const btncarloj = document.getElementById("link-voltar");
const explj = document.getElementById("explorar-loja");

const jogos = [
    {
    id: 1,
    nome: "God of War",
    empresa: "Santa Monica Studio",
    categoria: "AÇÃO",
    preco: 199.90,
    desconto: 30,
    capa: "../img/god-of-war.jpg",
    screenshots: ["../img/god-of-war.jpg", "../img/god-of-war-2.jpg", "../img/god-of-war-3.jpg"],
    descricao: "Acompanhe Kratos e Atreus em uma jornada épica pelos reinos da mitologia nórdica."
  },
  {
    id: 2,
    nome: "Red Dead Redemption 2",
    empresa: "Rockstar Games",
    categoria: "AVENTURA",
    preco: 299.90,
    desconto: 50,
    capa: "../img/rdr2.jpg",
    screenshots: ["../img/rdr2.jpg", "../img/rdr2-2.jpg", "../img/rdr2-3.jpg"],
    descricao: "Viva a história de Arthur Morgan e a gangue Van der Linde no coração do velho oeste."
  },
  {
    id: 3,
    nome: "Elden Ring",
    empresa: "FromSoftware",
    categoria: "RPG",
    preco: 229.90,
    desconto: 0,
    capa: "../img/eldenring.jpg",
    screenshots: ["../img/eldenring.jpg", "../img/eldenring-2.jpg", "../img/eldenring-3.jpg"],
    descricao: "Explore as Terras Intermédias, enfrente semideuses e torne-se o novo Lorde Prístino."
  },
  {
    id: 4,
    nome: "Doom Eternal",
    empresa: "id Software",
    categoria: "FPS",
    preco: 149.00,
    desconto: 40,
    capa: "../img/doom.jpg",
    screenshots: ["../img/doom.jpg", "../img/doom-2.jpg", "../img/doom-3.jpg"],
    descricao: "Assuma o papel do Doom Slayer em combates frenéticos em primeira pessoa."
  },
  {
    id: 5,
    nome: "Resident Evil 4 Remake",
    empresa: "Capcom",
    categoria: "TERROR",
    preco: 169.00,
    desconto: 0,
    capa: "../img/re4.jpg",
    screenshots: ["../img/re4.jpg", "../img/re4-2.jpg", "../img/re4-3.jpg"],
    descricao: "Sobreviva a um vilarejo isolado na Europa na pele de Leon S. Kennedy."
  },
  {
    id: 6,
    nome: "Hades",
    empresa: "Supergiant Games",
    categoria: "ROGUELIKE",
    preco: 73.99,
    desconto: 25,
    capa: "../img/hades.jpg",
    screenshots: ["../img/hades.jpg", "../img/hades-2.jpg", "../img/hades-3.jpg"],
    descricao: "Desafie o deus dos mortos e lute para escapar do Submundo neste roguelike premiado."
  },
  {
    id: 7,
    nome: "EA SPORTS FC 25",
    empresa: "EA Sports",
    categoria: "ESPORTES",
    preco: 299.00,
    desconto: 0,
    capa: "../img/eafc25.jpg",
    screenshots: ["../img/eafc25.jpg", "../img/eafc25-2.jpg", "../img/eafc25-3.jpg"],
    descricao: "Entre em campo com os maiores clubes, ligas e estrelas do futebol mundial."
  },
  {
    id: 8,
    nome: "Age of Empires IV",
    empresa: "Relic Entertainment",
    categoria: "ESTRATÉGIA",
    preco: 99.99,
    desconto: 20,
    capa: "../img/aoe4.jpg",
    screenshots: ["../img/aoe4.jpg", "../img/aoe4-2.jpg", "../img/aoe4-3.jpg"],
    descricao: "Comande civilizações históricas em batalhas épicas de estratégia em tempo real."
  },
  {
    id: 9,
    nome: "Forza Horizon 5",
    empresa: "Playground Games",
    categoria: "CORRIDA",
    preco: 249.00,
    desconto: 0,
    capa: "../img/forza5.jpg",
    screenshots: ["../img/forza5.jpg", "../img/forza5-2.jpg", "../img/forza5-3.jpg"],
    descricao: "Acelere centenas dos melhores carros do mundo pelas paisagens do México."
  },
  {
    id: 10,
    nome: "Minecraft",
    empresa: "Mojang Studios",
    categoria: "SANDBOX",
    preco: 149.00,
    desconto: 0,
    capa: "../img/minecraft.jpg",
    screenshots: ["../img/minecraft.jpg", "../img/minecraft-2.jpg", "../img/minecraft-3.jpg"],
    descricao: "Explore mundos infinitos e construa desde simples casas até grandiosos castelos."
  }
];

let catalogo = jogos;
let carrinho = [];
let biblioteca = [];

irloja();

btnlogo.addEventListener("click", irloja);
btnlog.addEventListener("click", irlogin);
btnlja.addEventListener("click", irloja);
btnbbl.addEventListener("click", vcpodeirprabbl);
btncar.addEventListener("click", ircarrinho);
btnldv.addEventListener("click", irloginDev);
btnvolt.addEventListener("click", irloja);
btncarr.addEventListener("click", irloja);
btnconti.addEventListener("click", irloja);

function irloja() {
    secaoLoja.style.display = "block";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function irlogin() {
    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "block";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function irbiblioteca() {
    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "block";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function ircarrinho() {
    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "block";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}

function irloginDev() {
    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "block";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}

function irareaDev() {
    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "block";
}

function vcpodeirprabbl() {
    if (logado) {
        irbiblioteca();}
        else {
            alert("logue primeiro");
            irlogin();
        }
    }

//parte de login normar e deve
if (btnldv) {
    btnldv.addEventListener("click", talogado);
}

function talogado() {
    if (!logado) {
        irloginDev();
        return;
    }

    if (aluno) {
        if (confirm("Deseja encerrar sessão?")) {
            logado = false;
            aluno = false;
            carrinho = [];
            renderizarcarrinho();
            irloja();

            btnlog.style.display = "block";
            btnldv.textContent = "Área Dev";
        }
        return;
    }

    if (confirm("ok pra encerrar sessão, e cancelar para ir pra area de dev")) {
        logado = false;
        carrinho = [];
        renderizarcarrinho();
        irloja();
        btnlog.style.display = "block";
        btnldv.textContent = "Login Dev";
    } else {
        irareaDev();
    }
}

document.getElementById("form-login-dev").addEventListener("submit", function(evento) {
    evento.preventDefault();
    logardev();
});


//parte de login do dev, deixa o nome da area dev pra moises e apaga o nome do login
function logardev() {
    const email = document.getElementById("dev-usuario");
    const senha = document.getElementById("dev-senha");

    if (email.value == "moises" &&
        senha.value == "adm1234") {
        irareaDev();  
        email.value = "";
        senha.value = "";
        btnlog.style.display = "none";
        btnldv.textContent = "Moises";
        logado = true;
        alert("logou fi");
    } else {
        alert("Acesso Negado");
        irloginDev();
    }
}

btnvoloja.addEventListener("click", irloja);

function logar() {
    const emailu = document.getElementById("user-email");
    const senhau = document.getElementById("user-senha");

    if (emailu.value == "aluno" &&
        senhau.value == "alu1234") {
        irbiblioteca();  
        emailu.value = "";
        senhau.value = "";
        btnlog.style.display = "none";
        btnldv.textContent = "Aluno";
        logado = true;
        aluno = true;
        alert("logou fi");
    } else {
        alert("Acesso Negado");
        irlogin();
    }
}

btndelogu.addEventListener("click", logar);

explj.addEventListener("click", irloja);




const compbanner = document.getElementById("hero-btn-comprar");
const contsjogos = document.getElementById("catalogo-jogos");
const semjogosalert = document.getElementById("aviso-sem-jogos");

function precfinalcalc(jogo) {
    let desconto = Number(jogo.desconto);
    if (desconto == 0) {
        return jogo.preco;
    }
    return jogo.preco - (jogo.preco * desconto / 100);
}

function bldepreco(jogo) {
    let desconto = Number(jogo.desconto);

    if (desconto == 0) {
        return '<div class="valor-jogo">R$ ' +
            (jogo.preco).toFixed(2) + '</div>';
    }

    let precoFinal = precfinalcalc(jogo);
    return '<div class="valor-jogo promo-linha">' +
        '<span class="desconto-badge">-' + desconto + '%</span>' +
        '<div>' +
            '<small class="preco-riscado">R$ ' +
                (jogo.preco).toFixed(2) + '</small>' +
            '<span>R$ ' + precoFinal.toFixed(2) + '</span>' +
        '</div>' +
    '</div>';
}




function renderizarbiblioteca() {
    let gradeBiblioteca = document.getElementById("grade-biblioteca");
    let avisoBibliotecaVazia = document.getElementById("biblioteca-vazia");

    if (gradeBiblioteca == null) {
        return;
    }

    gradeBiblioteca.innerHTML = "";

    if (biblioteca.length == 0) {
        if (avisoBibliotecaVazia != null) {
            avisoBibliotecaVazia.hidden = false;
        }
        return;
    }

    if (avisoBibliotecaVazia != null) {
        avisoBibliotecaVazia.hidden = true;
    }

    for (let i = 0; i < biblioteca.length; i++) {
        let jogo = biblioteca[i];
        let cartao = document.createElement("article");
        cartao.className = "cartao-jogo";
        cartao.innerHTML =
            '<div class="galeria-jogo">' +
                '<div class="faixa-imagens">' +
                    '<img src="' + jogo.capa + '" alt="' + jogo.nome + '" class="ativo">' +
                '</div>' +
            '</div>' +
            '<h3 class="nome-jogo">' + jogo.nome + '</h3>' +
            '<p class="resumo-jogo">' + jogo.empresa + '</p>' +
            '<div class="botoes-compra">' +
                '<button type="button" class="botao-comprar botao-jogar">Jogar</button>' +
            '</div>';

        let botaoJogar = cartao.querySelector(".botao-jogar");
        botaoJogar.addEventListener("click", function() {
            alert("Entrando no jogo");
        });

        gradeBiblioteca.appendChild(cartao);
    }
}


function renderizarloja() {
    if (contsjogos == null) {
        return;
    }

    let termo = textoBusca.trim().toLowerCase();
    let jogosFiltrados = [];

    for (let i = 0; i < catalogo.length; i++) {
        let jogo = catalogo[i];
        let categoriaCombina = categoriaFiltro == "todos" ||
            jogo.categoria.toLowerCase() == categoriaFiltro.toLowerCase();
        let pesquisaCombina = termo == "" ||
            jogo.nome.toLowerCase().includes(termo) ||
            jogo.empresa.toLowerCase().includes(termo);

        if (categoriaCombina && pesquisaCombina) {
            jogosFiltrados.push(jogo);
        }
    }

    contsjogos.innerHTML = "";
    if (semjogosalert != null) {
        semjogosalert.hidden = jogosFiltrados.length > 0;
    }

    for (let i = 0; i < jogosFiltrados.length; i++) {
        let cartao = criarjogocard(jogosFiltrados[i]);
        contsjogos.appendChild(cartao);
    }
}

if (filtocat != null) {
    filtocat.addEventListener("change", function() {
        categoriaFiltro = filtocat.value;
        renderizarloja();
    });
}

if (pesqu != null) {
    pesqu.addEventListener("input", function() {
        textoBusca = pesqu.value;
        renderizarloja();
    });
}

let jogoEditando = null;
const formularioJogoDev = document.getElementById("form-cadastro-jogo");

function renderizarListaDev() {
    let lista = document.getElementById("lista-jogos-cadastrados");
    let total = document.getElementById("total-jogos-cadastrados");
    lista.innerHTML = "";
    total.textContent = catalogo.length;

    for (let i = 0; i < catalogo.length; i++) {
        let jogo = catalogo[i];
        let item = document.createElement("article");
        item.className = "item-jogo-dev";
        item.innerHTML =
            '<img class="mini-capa-dev" src="' + jogo.capa + '" alt="' + jogo.nome + '">' +
            '<div class="info-jogo-dev">' +
                '<strong>' + jogo.nome + '</strong>' +
                '<span>' + jogo.categoria + ' - R$ ' +
                    precfinalcalc(jogo).toFixed(2) + '</span>' +
                '<span>' + jogo.empresa + '</span>' +
            '</div>' +
            '<div class="acoes-item-dev">' +
                '<button type="button" class="botao-editar-jogo">Editar</button>' +
                '<button type="button" class="botao-remover-jogo">Remover</button>' +
            '</div>';

        item.querySelector(".botao-editar-jogo").addEventListener("click", function() {
            editarJogoDev(jogo.id);
        });
        item.querySelector(".botao-remover-jogo").addEventListener("click", function() {
            removerJogoDev(jogo.id);
        });
        lista.appendChild(item);
    }
}

function editarJogoDev(id) {
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == id) {
            jogoEditando = catalogo[i];
            document.getElementById("cad-nome").value = jogoEditando.nome;
            document.getElementById("cad-empresa").value = jogoEditando.empresa;
            document.getElementById("cad-descricao").value = jogoEditando.descricao;
            document.getElementById("cad-categoria").value = jogoEditando.categoria;
            document.getElementById("cad-preco").value = jogoEditando.preco;
            document.getElementById("cad-desconto").value = jogoEditando.desconto;
            document.getElementById("cad-imagem").value = "";
            document.getElementById("img-preview-jogo").src = jogoEditando.capa;
            document.getElementById("img-preview-jogo").hidden = false;
            document.getElementById("texto-preview-vazio").hidden = true;
            document.getElementById("titulo-formulario-dev").textContent = "Editar Jogo";
            document.getElementById("btn-publicar-jogo").textContent = "Salvar alterações";
            document.getElementById("btn-cancelar-edicao").hidden = false;
            return;
        }
    }
}

function limparEdicaoDev() {
    jogoEditando = null;
    document.getElementById("titulo-formulario-dev").textContent = "Cadastrar Novo Título";
    document.getElementById("btn-publicar-jogo").textContent = "Publicar Jogo na Loja";
    document.getElementById("btn-cancelar-edicao").hidden = true;
    document.getElementById("img-preview-jogo").hidden = true;
    document.getElementById("texto-preview-vazio").hidden = false;
}

function removerJogoDev(id) {
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == id) {
            if (catalogo[i] == jogoEditando) {
                formularioJogoDev.reset();
                limparEdicaoDev();
            }
            catalogo.splice(i, 1);
            renderizarloja();
            renderizarListaDev();
            return;
        }
    }
}

formularioJogoDev.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let arquivo = document.getElementById("cad-imagem").files[0];
    if (jogoEditando == null && arquivo == null) {
        alert("Escolha a imagem de capa do jogo.");
        return;
    }

    function salvarJogo(capa) {
        if (jogoEditando == null) {
            let novoId = 1;
            for (let i = 0; i < catalogo.length; i++) {
                if (catalogo[i].id >= novoId) {
                    novoId = catalogo[i].id + 1;
                }
            }
            catalogo.push({
                id: novoId,
                nome: document.getElementById("cad-nome").value,
                empresa: document.getElementById("cad-empresa").value,
                descricao: document.getElementById("cad-descricao").value,
                categoria: document.getElementById("cad-categoria").value,
                preco: Number(document.getElementById("cad-preco").value),
                desconto: Number(document.getElementById("cad-desconto").value),
                capa: capa,
                screenshots: [capa, capa, capa]
            });
        } else {
            jogoEditando.nome = document.getElementById("cad-nome").value;
            jogoEditando.empresa = document.getElementById("cad-empresa").value;
            jogoEditando.descricao = document.getElementById("cad-descricao").value;
            jogoEditando.categoria = document.getElementById("cad-categoria").value;
            jogoEditando.preco = Number(document.getElementById("cad-preco").value);
            jogoEditando.desconto = Number(document.getElementById("cad-desconto").value);
            if (capa != jogoEditando.capa) {
                jogoEditando.capa = capa;
                jogoEditando.screenshots[0] = capa;
            }
        }

        formularioJogoDev.reset();
        limparEdicaoDev();
        renderizarloja();
        renderizarListaDev();
    }

    if (arquivo == null) {
        salvarJogo(jogoEditando.capa);
    } else {
        let leitor = new FileReader();
        leitor.onload = function() {
            salvarJogo(leitor.result);
        };
        leitor.readAsDataURL(arquivo);
    }
});

formularioJogoDev.addEventListener("reset", function() {
    setTimeout(limparEdicaoDev, 0);
});

document.getElementById("cad-imagem").addEventListener("change", function() {
    let arquivo = this.files[0];
    if (arquivo == null) {
        return;
    }

    let leitor = new FileReader();
    leitor.onload = function() {
        document.getElementById("img-preview-jogo").src = leitor.result;
        document.getElementById("img-preview-jogo").hidden = false;
        document.getElementById("texto-preview-vazio").hidden = true;
    };
    leitor.readAsDataURL(arquivo);
});

document.getElementById("btn-cancelar-edicao").addEventListener("click", function() {
    formularioJogoDev.reset();
    limparEdicaoDev();
});




function criarjogocard(jogo) {
    let cartao = document.createElement("article");
    cartao.className = "cartao-jogo";
    cartao.innerHTML =
        '<div class="galeria-jogo">' +
            '<div class="faixa-imagens">' +
                '<a href="#?id=' + jogo.id + '">' +
                    '<img src="' + jogo.screenshots[0] + '" alt="' + jogo.nome + '" class="ativo">' +
                '</a>' +
            '</div>' +
        '</div>' +
        '<h3 class="nome-jogo"><a href="#?id=' + jogo.id + '">' + jogo.nome + '</a></h3>' +
        '<p class="resumo-jogo">' + jogo.descricao + '</p>' +
        bldepreco(jogo) +
        '<div class="botoes-compra">' +
            '<button type="button" class="botao-comprar">Comprar agora</button>' +
            '<button type="button" class="botao-carrinho">Adicionar ao carrinho</button>' +
        '</div>';

    let linksJogo = cartao.querySelectorAll(".galeria-jogo a, .nome-jogo a");
    for (let i = 0; i < linksJogo.length; i++) {
        linksJogo[i].addEventListener("click", function(evento) {
            evento.preventDefault();
            verjogo(jogo.id);
        });
    }

    let botaoComprar = cartao.querySelector(".botao-comprar");
    let botaoAdicionar = cartao.querySelector(".botao-carrinho");

    botaoComprar.addEventListener("click", function() {
        addjogocar(jogo.id);
        if (logado) {
            ircarrinho();
        }
    });

    botaoAdicionar.addEventListener("click", function() {
        let foiAdicionado = addjogocar(jogo.id);
        if (!logado) {
            return;
        }

        if (foiAdicionado) {
            botaoAdicionar.textContent = "Adicionado";
        } else {
            botaoAdicionar.textContent = "Ja esta no carrinho";
        }
    });

    return cartao;
}



function verjogo(idJogo) {
    let jogoEscolhido = null;

    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == idJogo) {
            jogoEscolhido = catalogo[i];
            break;
        }
    }

    let imgbanjogo = document.getElementById("imagem-principal-jogo");
    let titulo = document.getElementById("titulo-jogo");
    let empresa = document.getElementById("empresa-jogo");
    let descricao = document.getElementById("descricao-jogo");
    let categoria = document.getElementById("tag-categoria-jogo");
    let preco = document.getElementById("preco-jogo");

    imgbanjogo.src = jogoEscolhido.capa;
    imgbanjogo.alt = "Capa de " + jogoEscolhido.nome;
    titulo.textContent = jogoEscolhido.nome;
    empresa.textContent = jogoEscolhido.empresa;
    descricao.textContent = jogoEscolhido.descricao;
    categoria.textContent = jogoEscolhido.categoria;

    let precoFinal = precfinalcalc(jogoEscolhido);
    preco.textContent = Number(jogoEscolhido.desconto) > 0
        ? "R$ " + precoFinal.toFixed(2) + " (-" + jogoEscolhido.desconto + "%)"
        : "R$ " + precoFinal.toFixed(2);

    let imagens = jogoEscolhido.screenshots;
    for (let i = 1; i <= 3; i++) {
        let miniatura = document.getElementById("thumb-" + i);
        miniatura.src = imagens[i - 1];
        miniatura.alt = "Imagem " + i + " de " + jogoEscolhido.nome;
        miniatura.hidden = false;
        miniatura.onclick = function() {
        imgbanjogo.src = miniatura.src;
        };
    }

    secaoLoja.style.display = "none";
    secaoBiblioteca.style.display = "none";
    secaoCarrinho.style.display = "none";
    secaoLoginDev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "block";
    secaodev.style.display = "none";

    let botaoComprar = document.getElementById("btn-comprar-agora");
    let botaoAdicionar = document.getElementById("btn-add-carrinho");

    botaoComprar.onclick = function() {
        addjogocar(jogoEscolhido.id);
        if (logado) {
            ircarrinho();
        }
    };

    botaoAdicionar.onclick = function() {
        let foiAdicionado = addjogocar(jogoEscolhido.id);
        if (!logado) {
            return;
        }

        botaoAdicionar.textContent = foiAdicionado
            ? "Adicionado"
            : "Ja esta no carrinho";
    };
}




function addjogocar(idJogo) {
    if (!logado) {
        alert("Faça login antes de adicionar jogos ao carrinho.");
        irlogin();
        return false;
    }

    let jogoEscolhido = null;

    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == idJogo) {
            jogoEscolhido = catalogo[i];
            break;
        }
    }

    if (jogoEscolhido == null) {
        return false;
    }

    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id == idJogo) {
            return false;
        }
    }

    let jogoNoCarrinho = {
        id: jogoEscolhido.id,
        nome: jogoEscolhido.nome,
        empresa: jogoEscolhido.empresa,
        categoria: jogoEscolhido.categoria,
        preco: precfinalcalc(jogoEscolhido),
        desconto: jogoEscolhido.desconto,
        capa: jogoEscolhido.capa,
        screenshots: jogoEscolhido.screenshots,
        descricao: jogoEscolhido.descricao
    };

    carrinho.push(jogoNoCarrinho);
    renderizarcarrinho();
    return true;
}

function renderizarcarrinho() {
    let listaCarrinho = document.getElementById("lista-carrinho");
    let avisoCarrinhoVazio = document.getElementById("carrinho-vazio");
    let campoSubtotal = document.getElementById("subtotal-carrinho");
    let campoTotal = document.getElementById("total-carrinho");

    if (listaCarrinho == null) {
        return;
    }

    listaCarrinho.innerHTML = "";
    let soma = 0;

    if (carrinho.length == 0) {
        if (avisoCarrinhoVazio != null) {
            avisoCarrinhoVazio.hidden = false;
        }
        if (campoSubtotal != null) {
            campoSubtotal.textContent = 0;
        }
        if (campoTotal != null) {
            campoTotal.textContent = 0;
        }
        return;
    }

    if (avisoCarrinhoVazio != null) {
        avisoCarrinhoVazio.hidden = true;
    }

    for (let i = 0; i < carrinho.length; i++) {
        let jogo = carrinho[i];
        soma = soma + jogo.preco;

        let item = document.createElement("article");
        item.className = "item-carrinho";
        item.innerHTML =
            '<img src="' + jogo.capa + '" alt="' + jogo.nome + '">' +
            '<div class="item-carrinho-info">' +
                '<strong class="item-carrinho-titulo">' + jogo.nome + '</strong>' +
                '<span class="item-carrinho-meta">' + jogo.empresa + '</span>' +
            '</div>' +
            '<div>' +
                '<strong>' + "R$ " + jogo.preco.toFixed(2) + '</strong>' +
                '<button type="button" class="btn-link-remover">Remover</button>' +
            '</div>';

        let botaoRemover = item.querySelector(".btn-link-remover");
        let idJogo = jogo.id;
        botaoRemover.addEventListener("click", function() {
            removerDoCarrinho(idJogo);
        });

        listaCarrinho.appendChild(item);
    }

    if (campoSubtotal != null) {
        campoSubtotal.textContent = soma.toFixed(2);
    }
    if (campoTotal != null) {
        campoTotal.textContent = soma.toFixed(2);
    }
}

function removerDoCarrinho(idJogo) {
    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id == idJogo) {
            carrinho.splice(i, 1);
            break;
        }
    }
    renderizarcarrinho();
}

function finalizarcompra() {
    if (carrinho.length == 0) {
        alert("Seu carrinho esta vazio.");
        return;
    }

    let jogosAdicionados = 0;

    for (let i = 0; i < carrinho.length; i++) {
        let jaEstaNaBiblioteca = false;

        for (let j = 0; j < biblioteca.length; j++) {
            if (biblioteca[j].id == carrinho[i].id) {
                jaEstaNaBiblioteca = true;
                break;
            }
        }

        if (!jaEstaNaBiblioteca) {
            biblioteca.push(carrinho[i]);
            jogosAdicionados++;
        }
    }

    carrinho = [];
    renderizarcarrinho();
    renderizarbiblioteca();
    irbiblioteca();

    if (jogosAdicionados > 0) {
        alert("Compra finalizada! Os jogos foram adicionados a sua biblioteca.");
    } else {
        alert("Esses jogos ja estavam na sua biblioteca.");
    }
}

let botaoFinalizarCompra = document.getElementById("btn-finalizar");
if (botaoFinalizarCompra != null) {
    botaoFinalizarCompra.addEventListener("click", finalizarcompra);
}

let botaoLimparCarrinho = document.getElementById("btn-limpar");
if (botaoLimparCarrinho != null) {
    botaoLimparCarrinho.addEventListener("click", function() {
        carrinho = [];
        renderizarcarrinho();
    });
}

function pesquisarJogo() {
    textoBusca = pesqu.value;
    renderizarLoja();
} 

function mudarCategoria() {
    categoriaFiltro = filtocat.value;
    renderizarLoja();
}

renderizarloja();
renderizarcarrinho();
renderizarbiblioteca();
renderizarListaDev();































/*

let slideHero = 0;


const botaoHeroAnterior = document.getElementById("hero-prev");
const botaoHeroProximo = document.getElementById("hero-next");
const botaoComprarHero = document.getElementById("hero-btn-comprar");




// Troca uma imagem com um pequeno efeito.
function trocarImagem(imagem, novoEndereco) {
    if (imagem == null || imagem.getAttribute("src") == novoEndereco) {
        return;
    }

    imagem.classList.add("img-trocando");
    setTimeout(function() {
        imagem.src = novoEndereco;
        imagem.classList.remove("img-trocando");
    }, 150);
}



    // Adicionar ao carrinho mantem o usuario na loja.
    botaoAdicionar.addEventListener("click", function() {
        let foiAdicionado = adicionarItemCarrinho(jogo.id);
        if (!logado) {
            return;
        }

        if (foiAdicionado) {
            botaoAdicionar.textContent = "Adicionado";
        } else {
            botaoAdicionar.textContent = "Ja esta no carrinho";
        }
    });

    return cartao;
}















// Atualiza os dados do jogo em destaque no topo.
function atualizarHero() {
    let jogosEmPromocao = [];

    for (let i = 0; i < catalogo.length; i++) {
        if (Number(catalogo[i].desconto) > 0) {
            jogosEmPromocao.push(catalogo[i]);
        }
    }

    let jogosDestaque = [];
    if (jogosEmPromocao.length > 0) {
        jogosDestaque = jogosEmPromocao;
    } else {
        for (let i = 0; i < catalogo.length && i < 5; i++) {
            jogosDestaque.push(catalogo[i]);
        }
    }

    if (jogosDestaque.length == 0) {
        return;
    }

    if (slideHero >= jogosDestaque.length) {
        slideHero = 0;
    }
    if (slideHero < 0) {
        slideHero = jogosDestaque.length - 1;
    }

    let jogo = jogosDestaque[slideHero];
    let capa = document.getElementById("hero-capa");
    let caixaMiniaturas = document.getElementById("hero-prints");
    let linkCapa = document.getElementById("hero-link-capa");
    let titulo = document.getElementById("hero-titulo");
    let empresa = document.getElementById("hero-empresa");
    let precoNovo = document.getElementById("hero-preco-novo");
    let precoAntigo = document.getElementById("hero-preco-antigo");
    let etiquetaDesconto = document.getElementById("hero-badge");

    if (capa == null || caixaMiniaturas == null) {
        return;
    }

    trocarImagem(capa, jogo.capa);
    capa.alt = jogo.nome;
    linkCapa.href = "JOGO.HTML?id=" + jogo.id;
    titulo.textContent = jogo.nome;
    empresa.textContent = jogo.empresa + " - " + jogo.categoria;
    precoNovo.textContent = formatarMoeda(calcularPrecoFinal(jogo));

    let desconto = Number(jogo.desconto);
    if (desconto > 0) {
        etiquetaDesconto.hidden = false;
        etiquetaDesconto.textContent = "-" + desconto + "%";
        precoAntigo.hidden = false;
        precoAntigo.textContent = formatarMoeda(jogo.preco);
    } else {
        etiquetaDesconto.hidden = true;
        precoAntigo.hidden = true;
    }

    let imagens = jogo.screenshots;
    if (imagens == null || imagens.length == 0) {
        imagens = [jogo.capa];
    }

    caixaMiniaturas.innerHTML = "";
    for (let i = 0; i < imagens.length && i < 4; i++) {
        let miniatura = document.createElement("img");
        miniatura.src = imagens[i];
        miniatura.alt = "Imagem de " + jogo.nome;
        caixaMiniaturas.appendChild(miniatura);

        miniatura.addEventListener("mouseenter", function() {
            trocarImagem(capa, miniatura.src);
        });
        miniatura.addEventListener("mouseleave", function() {
            trocarImagem(capa, jogo.capa);
        });
    }

    botaoComprarHero.onclick = function() {
        adicionarItemCarrinho(jogo.id);
        if (logado) {
            ircarrinho();
        }
    };
}

// Atualiza a loja quando o usuario muda o filtro ou pesquisa.


function pesquisarJogo() {
    textoBusca = campoPesquisa.value;
    renderizarLoja();
}

function mostrarHeroAnterior() {
    slideHero = slideHero - 1;
    atualizarHero();
}

function mostrarProximoHero() {
    slideHero = slideHero + 1;
    atualizarHero();
}

if (botaoHeroAnterior != null) {
    botaoHeroAnterior.addEventListener("click", mostrarHeroAnterior);
}
if (botaoHeroProximo != null) {
    botaoHeroProximo.addEventListener("click", mostrarProximoHero);
}



atualizarHero();

*/
