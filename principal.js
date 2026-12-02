logado = false;
aluno = false;

let categoriafiltro = "todos";
let textobusca = "";

const filtocat = document.getElementById("filtro-categoria"); 
const pesqu = document.getElementById("pesquisa-jogos"); 
const btnvoloja = document.getElementById("btn-voltar-loja");
const btndelogu = document.getElementById("btn-entraru");
const btnvolt = document.getElementById("voltar-jogo-loja");
const btnvoltlogin = document.getElementById("voltar-login-loja");
const btncarr = document.getElementById("voltar-carrinho");
const btnconti = document.getElementById("continuar-comprando");


const btnlogo = document.getElementById("pglogo");
const btnlog = document.getElementById("pglog");
const btnlja = document.getElementById("pglja");
const btnbbl = document.getElementById("pgbbl");
const btncar = document.getElementById("pgcar");
const btnldv = document.getElementById("pgldv");
const btnaltsenha = document.getElementById("btn-alternar-senha");
const senhadev = document.getElementById("dev-senha");


const secaoloja = document.getElementById("Loja-inicial");
const secaobiblioteca = document.getElementById("biblioteca");
const secaocarrinho = document.getElementById("carrinho");
const secaologindev = document.getElementById("login-de-dev");
const secaologin = document.getElementById("login-normal");
const secaojogo = document.getElementById("pagina-do-jogo");
const secaodev = document.getElementById("area-do-dev");
const btncarloj = document.getElementById("voltar-jogo-loja");
const explj = document.getElementById("explorar-loja");

const jogos = [
  {
    id: 1,
    nome: "God of War",
    empresa: "Santa Monica Studio",
    categoria: "AÇÃO",
    preco: 199.90,
    desconto: 30,
    capa: "img/god-of-war.jpg",
    screenshots: ["img/god-of-war.jpg", "img/god-of-war-2.jpg", "img/god-of-war-3.jpg", "img/god-of-war-4.jpg"],
    descricao: "Acompanhe Kratos e Atreus em uma jornada épica pelos reinos da mitologia nórdica."
  },
  {
    id: 2,
    nome: "Red Dead Redemption 2",
    empresa: "Rockstar Games",
    categoria: "AVENTURA",
    preco: 299.90,
    desconto: 50,
    capa: "img/rdr2.jpg",
    screenshots: ["img/rdr2.jpg", "img/rdr2-2.jpg", "img/rdr2-3.jpg", "img/rdr2-4.jpg"],
    descricao: "Viva a história de Arthur Morgan e a gangue Van der Linde no coração do velho oeste."
  },
  {
    id: 3,
    nome: "Elden Ring",
    empresa: "FromSoftware",
    categoria: "RPG",
    preco: 229.90,
    desconto: 0,
    capa: "img/eldenring.jpg",
    screenshots: ["img/eldenring.jpg", "img/eldenring-2.jpg", "img/eldenring-3.jpg", "img/eldenring-4.jpg"],
    descricao: "Explore as Terras Intermédias, enfrente semideuses e torne-se o novo Lorde Prístino."
  },
  {
    id: 4,
    nome: "Doom Eternal",
    empresa: "id Software",
    categoria: "FPS",
    preco: 149.00,
    desconto: 40,
    capa: "img/doom.jpg",
    screenshots: ["img/doom.jpg", "img/doom-2.jpg", "img/doom-3.jpg", "img/doom-4.jpg"],
    descricao: "Assuma o papel do Doom Slayer em combates frenéticos em primeira pessoa."
  },
  {
    id: 5,
    nome: "Resident Evil 4 Remake",
    empresa: "Capcom",
    categoria: "TERROR",
    preco: 169.00,
    desconto: 0,
    capa: "img/re4.jpg",
    screenshots: ["img/re4.jpg", "img/re4-2.jpg", "img/re4-3.jpg", "img/re4-4.jpg"],
    descricao: "Sobreviva a um vilarejo isolado na Europa na pele de Leon S. Kennedy."
  },
  {
    id: 6,
    nome: "Hades",
    empresa: "Supergiant Games",
    categoria: "ROGUELIKE",
    preco: 73.99,
    desconto: 25,
    capa: "img/hades.jpg",
    screenshots: ["img/hades.jpg", "img/hades-2.jpg", "img/hades-3.jpg", "img/hades-4.jpg"],
    descricao: "Desafie o deus dos mortos e lute para escapar do Submundo neste roguelike premiado."
  },
  {
    id: 7,
    nome: "EA SPORTS FC 25",
    empresa: "EA Sports",
    categoria: "ESPORTES",
    preco: 299.00,
    desconto: 0,
    capa: "img/eafc25.jpg",
    screenshots: ["img/eafc25.jpg", "img/eafc25-2.jpg", "img/eafc25-3.jpg", "img/eafc25-4.jpg"],
    descricao: "Entre em campo com os maiores clubes, ligas e estrelas do futebol mundial."
  },
  {
    id: 8,
    nome: "Age of Empires IV",
    empresa: "Relic Entertainment",
    categoria: "ESTRATÉGIA",
    preco: 99.99,
    desconto: 20,
    capa: "img/aoe4.jpg",
    screenshots: ["img/aoe4.jpg", "img/aoe4-2.jpg", "img/aoe4-3.jpg", "img/aoe4-4.jpg"],
    descricao: "Comande civilizações históricas em batalhas épicas de estratégia em tempo real."
  },
  {
    id: 9,
    nome: "Forza Horizon 5",
    empresa: "Playground Games",
    categoria: "CORRIDA",
    preco: 249.00,
    desconto: 0,
    capa: "img/forza5.jpg",
    screenshots: ["img/forza5.jpg", "img/forza5-2.jpg", "img/forza5-3.jpg", "img/forza5-4.jpg"],
    descricao: "Acelere centenas dos melhores carros do mundo pelas paisagens do México."
  },
  {
    id: 10,
    nome: "Minecraft",
    empresa: "Mojang Studios",
    categoria: "SANDBOX",
    preco: 149.00,
    desconto: 0,
    capa: "img/minecraft.jpg",
    screenshots: ["img/minecraft.jpg", "img/minecraft-2.jpg", "img/minecraft-3.jpg", "img/minecraft-4.jpg"],
    descricao: "Explore mundos infinitos e construa desde simples casas até grandiosos castelos."
  },
  {
    id: 11,
    nome: "Hollow Knight",
    empresa: "Team Cherry",
    categoria: "AVENTURA",
    preco: 46.99,
    desconto: 50,
    capa: "img/hollow-knight.jpg",
    screenshots: ["img/hollow-knight.jpg", "img/hollow-knight-2.jpg", "img/hollow-knight-3.jpg", "img/hollow-knight-4.jpg"],
    descricao: "Desça até as profundezas de Hallownest, um reino esquecido de insetos e heróis."
  },
  {
    id: 12,
    nome: "Hollow Knight: Silksong",
    empresa: "Team Cherry",
    categoria: "AÇÃO",
    preco: 89.90,
    desconto: 0,
    capa: "img/silksong.jpg",
    screenshots: ["img/silksong.jpg", "img/silksong-2.jpg", "img/silksong-3.jpg", "img/silksong-4.jpg"],
    descricao: "Jogue como Hornet e ascenda até o pico de um reino assombrado governado pela seda e pela música."
  },
  {
    id: 13,
    nome: "Devil May Cry 5",
    empresa: "Capcom",
    categoria: "AÇÃO",
    preco: 99.90,
    desconto: 50,
    capa: "img/dmc5.jpg",
    screenshots: ["img/dmc5.jpg", "img/dmc5-2.jpg", "img/dmc5-3.jpg", "img/dmc5-4.jpg"],
    descricao: "Execute combos estilosos e frenéticos contra uma invasão demoníaca."
  },
  {
    id: 14,
    nome: "The Witcher 3: Wild Hunt",
    empresa: "CD Projekt Red",
    categoria: "RPG",
    preco: 129.99,
    desconto: 60,
    capa: "img/witcher3.jpg",
    screenshots: ["img/witcher3.jpg", "img/witcher3-2.jpg", "img/witcher3-3.jpg", "img/witcher3-4.jpg"],
    descricao: "Cace monstros como Geralt de Rívia em um continente devastado pela guerra."
  },
  {
    id: 15,
    nome: "Counter-Strike 2",
    empresa: "Valve",
    categoria: "FPS",
    preco: 0,
    desconto: 0,
    capa: "img/cs2.jpg",
    screenshots: ["img/cs2.jpg", "img/cs2-2.jpg", "img/cs2-3.jpg", "img/cs2-4.jpg"],
    descricao: "Partidas táticas competitivas em equipe com precisão e trabalho coordenado."
  },
  {
    id: 16,
    nome: "Silent Hill 2 Remake",
    empresa: "Bloober Team",
    categoria: "TERROR",
    preco: 249.90,
    desconto: 20,
    capa: "img/sh2.jpg",
    screenshots: ["img/sh2.jpg", "img/sh2-2.jpg", "img/sh2-3.jpg", "img/sh2-4.jpg"],
    descricao: "Enfrente criaturas perturbadoras nas ruas enevoadas de Silent Hill."
  },
  {
    id: 17,
    nome: "Dead Cells",
    empresa: "Motion Twin",
    categoria: "ROGUELIKE",
    preco: 47.49,
    desconto: 40,
    capa: "img/deadcells.jpg",
    screenshots: ["img/deadcells.jpg", "img/deadcells-2.jpg", "img/deadcells-3.jpg", "img/deadcells-4.jpg"],
    descricao: "Explore um castelo em constante mudança em combates rápidos e desafiadores."
  },
  {
    id: 18,
    nome: "NBA 2K27",
    empresa: "Visual Concepts",
    categoria: "ESPORTES",
    preco: 299.90,
    desconto: 35,
    capa: "img/nba2k27.jpg",
    screenshots: ["img/nba2k27.jpg", "img/nba2k27-2.jpg", "img/nba2k27-3.jpg", "img/nba2k27-4.jpg"],
    descricao: "Domine as quadras com realismo total e modos de carreira completos."
  },
  {
    id: 19,
    nome: "Civilization VI",
    empresa: "Firaxis Games",
    categoria: "ESTRATÉGIA",
    preco: 129.00,
    desconto: 70,
    capa: "img/civ6.jpg",
    screenshots: ["img/civ6.jpg", "img/civ6-2.jpg", "img/civ6-3.jpg", "img/civ6-4.jpg"],
    descricao: "Construa um império capaz de resistir ao teste do tempo, da idade da pedra à era espacial."
  },
  {
    id: 20,
    nome: "Gran Turismo 7",
    empresa: "Polyphony Digital",
    categoria: "CORRIDA",
    preco: 249.90,
    desconto: 25,
    capa: "img/gt7.jpg",
    screenshots: ["img/gt7.jpg", "img/gt7-2.jpg", "img/gt7-3.jpg", "img/gt7-4.jpg"],
    descricao: "Colecione, ajuste e pilote centenas de carros lendários nos circuitos mais famosos do mundo."
  },
  {
    id: 21,
    nome: "Terraria",
    empresa: "Re-Logic",
    categoria: "SANDBOX",
    preco: 19.99,
    desconto: 50,
    capa: "img/terraria.jpg",
    screenshots: ["img/terraria.jpg", "img/terraria-2.jpg", "img/terraria-3.jpg", "img/terraria-4.jpg"],
    descricao: "Cave, lute, explore e construa em um mundo repleto de chefes e segredos."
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
btnvoltlogin.addEventListener("click", irloja);
btncarr.addEventListener("click", irloja);
btnconti.addEventListener("click", irloja);


function irloja() {
    secaoloja.style.display = "block";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function irlogin() {
    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "none";
    secaologin.style.display = "block";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function irbiblioteca() {
    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "block";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}   

function ircarrinho() {
    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "block";
    secaologindev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}

function irloginDev() {
    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "block";
    secaologin.style.display = "none";
    secaojogo.style.display = "none";
    secaodev.style.display = "none";
}

function irareaDev() {
    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "none";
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

    if (email.value == "Moises" &&
        senha.value == "ADM123") {
        irareaDev();  
        email.value = "";
        senha.value = "";
        btnlog.style.display = "none";
        btnldv.textContent = "Moises";
        logado = true;
        alert("Você logou como Desenvolvedor");
    } else {
        alert("Acesso Negado");
        irloginDev();
    }
}

btnaltsenha.addEventListener("click", function() {
    senhadev.type = senhadev.type == "password" ? "text" : "password";
    btnaltsenha.textContent = senhadev.type == "password" ? "Mostrar" : "Ocultar";
});

btnvoloja.addEventListener("click", irloja);

function logar() {
    const emailu = document.getElementById("user-email");
    const senhau = document.getElementById("user-senha");

    if (emailu.value == "aluno.escola@email.com.br" &&
        senhau.value == "Aluno123") {
        irbiblioteca();  
        emailu.value = "";
        senhau.value = "";
        btnlog.style.display = "none";
        btnldv.textContent = "Aluno";
        logado = true;
        aluno = true;
        alert("Você logou como Aluno");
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

    let precofinal = precfinalcalc(jogo);
    return '<div class="valor-jogo promo-linha">' +
        '<span class="desconto-badge">-' + desconto + '%</span>' +
        '<div>' +
            '<small class="preco-riscado">R$ ' +
                (jogo.preco).toFixed(2) + '</small>' +
            '<span>R$ ' + precofinal.toFixed(2) + '</span>' +
        '</div>' +
    '</div>';
}




function renderizarbiblioteca() {
    let gradebiblioteca = document.getElementById("grade-biblioteca");
    let bblvaz = document.getElementById("biblioteca-vazia");

    if (gradebiblioteca == null) {
        return;
    }

    gradebiblioteca.innerHTML = "";

    if (biblioteca.length == 0) {
        if (bblvaz != null) {
            bblvaz.hidden = false;
        }
        return;
    }

    if (bblvaz != null) {
        bblvaz.hidden = true;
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

        let botaojogar = cartao.querySelector(".botao-jogar");
        botaojogar.addEventListener("click", function() {
            alert("Entrando no jogo");
        });

        gradebiblioteca.appendChild(cartao);
    }
}


function renderizarloja() {
    if (contsjogos == null) {
        return;
    }

    let termo = textobusca.trim().toLowerCase();
    let jogosfiltrados = [];

    for (let i = 0; i < catalogo.length; i++) {
        let jogo = catalogo[i];
        let categoriacombina = categoriafiltro == "todos" ||
            jogo.categoria.toLowerCase() == categoriafiltro.toLowerCase();
        let pesquisacombina = termo == "" ||
            jogo.nome.toLowerCase().includes(termo) ||
            jogo.empresa.toLowerCase().includes(termo);

        if (categoriacombina && pesquisacombina) {
            jogosfiltrados.push(jogo);
        }
    }

    contsjogos.innerHTML = "";
    if (semjogosalert != null) {
        semjogosalert.hidden = jogosfiltrados.length > 0;
    }

    for (let i = 0; i < jogosfiltrados.length; i++) {
        let cartao = criarjogocard(jogosfiltrados[i]);
        contsjogos.appendChild(cartao);
    }
}

if (filtocat != null) {
    filtocat.addEventListener("change", function() {
        categoriafiltro = filtocat.value;
        renderizarloja();
    });
}

if (pesqu != null) {
    pesqu.addEventListener("input", function() {
        textobusca = pesqu.value;
        renderizarloja();
    });
}

let jogoeditando = null;
let imagensdev = [];
const formjgdev = document.getElementById("form-cadastro-jogo");

function atualizarPreviewDev(lista) {
    let grid = document.getElementById("grid-preview-jogos");
    let imgUnica = document.getElementById("img-preview-jogo");
    let textoVazio = document.getElementById("texto-preview-vazio");

    if (!lista || lista.length == 0) {
        if (grid) grid.innerHTML = "";
        if (imgUnica) imgUnica.hidden = true;
        if (textoVazio) textoVazio.hidden = false;
        return;
    }

    if (textoVazio) textoVazio.hidden = true;

    if (grid) {
        grid.innerHTML = "";
        for (let i = 0; i < lista.length; i++) {
            let img = document.createElement("img");
            img.src = lista[i];
            img.alt = "Imagem " + (i + 1);
            grid.appendChild(img);
        }
    } else if (imgUnica) {
        imgUnica.src = lista[0];
        imgUnica.hidden = false;
    }
}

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
                '<span>Desconto: ' + Number(jogo.desconto) + '%</span>' +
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
            jogoeditando = catalogo[i];
            document.getElementById("cad-nome").value = jogoeditando.nome;
            document.getElementById("cad-empresa").value = jogoeditando.empresa;
            document.getElementById("cad-descricao").value = jogoeditando.descricao;
            document.getElementById("cad-categoria").value = jogoeditando.categoria;
            document.getElementById("cad-preco").value = jogoeditando.preco;
            document.getElementById("cad-desconto").value = jogoeditando.desconto;
            document.getElementById("cad-imagem").value = "";

            imagensdev = jogoeditando.screenshots && jogoeditando.screenshots.length > 0
                ? jogoeditando.screenshots.slice(0, 4)
                : [jogoeditando.capa];
            atualizarPreviewDev(imagensdev);

            document.getElementById("titulo-formulario-dev").textContent = "Editar Jogo";
            document.getElementById("btn-publicar-jogo").textContent = "Salvar alterações";
            document.getElementById("btn-cancelar-edicao").hidden = false;
            return;
        }
    }
}

function limparEdicaoDev() {
    jogoeditando = null;
    imagensdev = [];
    document.getElementById("titulo-formulario-dev").textContent = "Cadastrar Novo Título";
    document.getElementById("btn-publicar-jogo").textContent = "Publicar Jogo na Loja";
    document.getElementById("btn-cancelar-edicao").hidden = true;
    atualizarPreviewDev([]);
}

function removerJogoDev(id) {
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == id) {
            if (catalogo[i] == jogoeditando) {
                formjgdev.reset();
                limparEdicaoDev();
            }
            catalogo.splice(i, 1);
            renderizarloja();
            renderizarListaDev();
            return;
        }
    }
}

formjgdev.addEventListener("submit", function(evento) {
    evento.preventDefault();

    if (jogoeditando == null && imagensdev.length == 0) {
        alert("Escolha pelo menos a imagem de capa do jogo.");
        return;
    }

    let listaFinal = imagensdev.length > 0 ? imagensdev : jogoeditando.screenshots;
    let capaPrincipal = listaFinal[0];
    let screenshotsFinais = [
        listaFinal[0],
        listaFinal[1] || listaFinal[0],
        listaFinal[2] || listaFinal[0],
        listaFinal[3] || listaFinal[0]
    ];

    if (jogoeditando == null) {
        let novoid = 1;
        for (let i = 0; i < catalogo.length; i++) {
            if (catalogo[i].id >= novoid) {
                novoid = catalogo[i].id + 1;
            }
        }
        catalogo.push({
            id: novoid,
            nome: document.getElementById("cad-nome").value,
            empresa: document.getElementById("cad-empresa").value,
            descricao: document.getElementById("cad-descricao").value,
            categoria: document.getElementById("cad-categoria").value,
            preco: Number(document.getElementById("cad-preco").value),
            desconto: Number(document.getElementById("cad-desconto").value),
            capa: capaPrincipal,
            screenshots: screenshotsFinais
        });
    } else {
        jogoeditando.nome = document.getElementById("cad-nome").value;
        jogoeditando.empresa = document.getElementById("cad-empresa").value;
        jogoeditando.descricao = document.getElementById("cad-descricao").value;
        jogoeditando.categoria = document.getElementById("cad-categoria").value;
        jogoeditando.preco = Number(document.getElementById("cad-preco").value);
        jogoeditando.desconto = Number(document.getElementById("cad-desconto").value);
        jogoeditando.capa = capaPrincipal;
        jogoeditando.screenshots = screenshotsFinais;
    }

    formjgdev.reset();
    limparEdicaoDev();
    renderizarloja();
    renderizarListaDev();
    atualizarHero();
});

formjgdev.addEventListener("reset", function() {
    setTimeout(limparEdicaoDev, 0);
});

document.getElementById("cad-imagem").addEventListener("change", function() {
    let arquivos = this.files;
    if (!arquivos || arquivos.length == 0) {
        return;
    }

    let limite = arquivos.length > 4 ? 4 : arquivos.length;
    if (arquivos.length > 4) {
        alert("Você selecionou mais de 4 imagens. Apenas as 4 primeiras serão usadas.");
    }

    imagensdev = [];
    let lidas = 0;

    for (let i = 0; i < limite; i++) {
        let leitor = new FileReader();
        leitor.onload = function() {
            imagensdev[i] = leitor.result;
            lidas++;
            if (lidas == limite) {
                atualizarPreviewDev(imagensdev);
            }
        };
        leitor.readAsDataURL(arquivos[i]);
    }
});

document.getElementById("btn-cancelar-edicao").addEventListener("click", function() {
    formjgdev.reset();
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

        let imgCard = cartao.querySelector(".faixa-imagens img");
    let listaImgs = jogo.screenshots && jogo.screenshots.length > 0 ? jogo.screenshots : [jogo.capa];
    let indiceImg = 0;
    let intervaloCard = null;

    cartao.addEventListener("mouseenter", function() {
        if (listaImgs.length <= 1) return;
        intervaloCard = setInterval(function() {
            indiceImg = (indiceImg + 1) % listaImgs.length;
            trocarImagem(imgCard, listaImgs[indiceImg]);
        }, 1200);
    });

    cartao.addEventListener("mouseleave", function() {
        clearInterval(intervaloCard);
        indiceImg = 0;
        trocarImagem(imgCard, listaImgs[0]);
    });

    let linksjogo = cartao.querySelectorAll(".galeria-jogo a, .nome-jogo a");
    for (let i = 0; i < linksjogo.length; i++) {
        linksjogo[i].addEventListener("click", function(evento) {
            evento.preventDefault();
            verjogo(jogo.id);
        });
    }

    let botaocomprar = cartao.querySelector(".botao-comprar");
    let botaoadicionar = cartao.querySelector(".botao-carrinho");

    botaocomprar.addEventListener("click", function() {
        addjogocar(jogo.id);
        if (logado) {
            ircarrinho();
        }
    });

    botaoadicionar.addEventListener("click", function() {
        let foiadicionado = addjogocar(jogo.id);
        if (!logado) {
            return;
        }

        if (foiadicionado) {
            botaoadicionar.textContent = "Adicionado";
        } else {
            botaoadicionar.textContent = "Ja esta no carrinho";
        }
    });

    return cartao;
}



function verjogo(idjogo) {
    let jogoescolhido = null;

    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == idjogo) {
            jogoescolhido = catalogo[i];
            break;
        }
    }

    let imgbanjogo = document.getElementById("imagem-principal-jogo");
    let titulo = document.getElementById("titulo-jogo");
    let empresa = document.getElementById("empresa-jogo");
    let descricao = document.getElementById("descricao-jogo");
    let categoria = document.getElementById("tag-categoria-jogo");
    let preco = document.getElementById("preco-jogo");

    imgbanjogo.src = jogoescolhido.capa;
    imgbanjogo.alt = "Capa de " + jogoescolhido.nome;
    titulo.textContent = jogoescolhido.nome;
    empresa.textContent = jogoescolhido.empresa;
    descricao.textContent = jogoescolhido.descricao;
    categoria.textContent = jogoescolhido.categoria;

    let precofinal = precfinalcalc(jogoescolhido);
    preco.textContent = Number(jogoescolhido.desconto) > 0
        ? "R$ " + precofinal.toFixed(2) + " (-" + jogoescolhido.desconto + "%)"
        : "R$ " + precofinal.toFixed(2);

    let imagens = jogoescolhido.screenshots;
    for (let i = 1; i <= 4; i++) {
        let miniatura = document.getElementById("thumb-" + i);
        miniatura.src = imagens[i - 1];
        miniatura.alt = "Imagem " + i + " de " + jogoescolhido.nome;
        miniatura.hidden = false;
        miniatura.onclick = function() {
        imgbanjogo.src = miniatura.src;
        };
    }

    secaoloja.style.display = "none";
    secaobiblioteca.style.display = "none";
    secaocarrinho.style.display = "none";
    secaologindev.style.display = "none";
    secaologin.style.display = "none";
    secaojogo.style.display = "block";
    secaodev.style.display = "none";

    let botaocomprar = document.getElementById("btn-comprar-agora");
    let botaoadicionar = document.getElementById("btn-add-carrinho");

    botaocomprar.onclick = function() {
        addjogocar(jogoescolhido.id);
        if (logado) {
            ircarrinho();
        }
    };

    botaoadicionar.onclick = function() {
        let foiadicionado = addjogocar(jogoescolhido.id);
        if (!logado) {
            return;
        }

        botaoadicionar.textContent = foiadicionado
            ? "Adicionado"
            : "Ja esta no carrinho";
    };
}




function addjogocar(idjogo) {
    if (!logado) {
        alert("Faça login antes de adicionar jogos ao carrinho.");
        irlogin();
        return false;
    }

    let jogoescolhido = null;

    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id == idjogo) {
            jogoescolhido = catalogo[i];
            break;
        }
    }

    if (jogoescolhido == null) {
        return false;
    }

    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id == idjogo) {
            return false;
        }
    }

    let jogonocarrinho = {
        id: jogoescolhido.id,
        nome: jogoescolhido.nome,
        empresa: jogoescolhido.empresa,
        categoria: jogoescolhido.categoria,
        preco: precfinalcalc(jogoescolhido),
        desconto: jogoescolhido.desconto,
        capa: jogoescolhido.capa,
        screenshots: jogoescolhido.screenshots,
        descricao: jogoescolhido.descricao
    };

    carrinho.push(jogonocarrinho);
    renderizarcarrinho();
    return true;
}

function renderizarcarrinho() {
    let qtdcarrinho = document.getElementById("qtd-carrinho");
    let listacarrinho = document.getElementById("lista-carrinho");
    let carrvaz = document.getElementById("carrinho-vazio");
    let camposubtotal = document.getElementById("subtotal-carrinho");
    let campototal = document.getElementById("total-carrinho");

    if (qtdcarrinho != null) {
        qtdcarrinho.textContent = carrinho.length;
    }

    if (listacarrinho == null) {
        return;
    }

    listacarrinho.innerHTML = "";
    let soma = 0;

    if (carrinho.length == 0) {
        if (carrvaz != null) {
            carrvaz.hidden = false;
        }
        if (camposubtotal != null) {
            camposubtotal.textContent = 0;
        }
        if (campototal != null) {
            campototal.textContent = 0;
        }
        return;
    }

    if (carrvaz != null) {
        carrvaz.hidden = true;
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

        let botaoremover = item.querySelector(".btn-link-remover");
        let idjogo = jogo.id;
        botaoremover.addEventListener("click", function() {
            removerDoCarrinho(idjogo);
        });

        listacarrinho.appendChild(item);
    }

    if (camposubtotal != null) {
        camposubtotal.textContent = soma.toFixed(2);
    }
    if (campototal != null) {
        campototal.textContent = soma.toFixed(2);
    }
}

function removerDoCarrinho(idjogo) {
    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id == idjogo) {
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

    let jgadd = 0;

    for (let i = 0; i < carrinho.length; i++) {
        let jnbbl = false;

        for (let j = 0; j < biblioteca.length; j++) {
            if (biblioteca[j].id == carrinho[i].id) {
                jnbbl = true;
                break;
            }
        }

        if (!jnbbl) {
            biblioteca.push(carrinho[i]);
            jgadd++;
        }
    }

    carrinho = [];
    renderizarcarrinho();
    renderizarbiblioteca();
    irbiblioteca();

    if (jgadd > 0) {
        alert("Compra finalizada! Os jogos foram adicionados a sua biblioteca.");
    } else {
        alert("Esses jogos ja estavam na sua biblioteca.");
    }
}

let btnfincom = document.getElementById("btn-finalizar");
if (btnfincom != null) {
    btnfincom.addEventListener("click", finalizarcompra);
}

let btnlimcar = document.getElementById("btn-limpar");
if (btnlimcar != null) {
    btnlimcar.addEventListener("click", function() {
        carrinho = [];
        renderizarcarrinho();
    });
}

function pesquisarJogo() {
    textobusca = pesqu.value;
    renderizarLoja();
} 

function mudarCategoria() {
    categoriafiltro = filtocat.value;
    renderizarLoja();
}

renderizarloja();
renderizarcarrinho();
renderizarbiblioteca();
renderizarListaDev();



let slidehero = 0;


const btnanthero = document.getElementById("hero-prev");
const btnproxhero = document.getElementById("hero-next");
const btncomphero = document.getElementById("hero-btn-comprar");
const linkcapahero = document.getElementById("hero-link-capa");

// Troca uma imagem com um pequeno efeito.
function trocarImagem(imagem, novoendereco) {
    if (imagem == null || imagem.getAttribute("src") == novoendereco) {
        return;
    }

    imagem.classList.add("img-trocando");
    setTimeout(function() {
        imagem.src = novoendereco;
        imagem.classList.remove("img-trocando");
    }, 150);
}

// Atualiza os dados do jogo em destaque no topo.
function atualizarHero() {
    let jogospromo = [];

    for (let i = 0; i < catalogo.length; i++) {
        if (Number(catalogo[i].desconto) > 0) {
            jogospromo.push(catalogo[i]);
        }
    }

    let jogosdestaque = [];
    if (jogospromo.length > 0) {
        jogosdestaque = jogospromo;
    } else {
        for (let i = 0; i < catalogo.length && i < 5; i++) {
            jogosdestaque.push(catalogo[i]);
        }
    }

    if (jogosdestaque.length == 0) {
        return;
    }

    if (slidehero >= jogosdestaque.length) {
        slidehero = 0;
    }
    if (slidehero < 0) {
        slidehero = jogosdestaque.length - 1;
    }

    let jogo = jogosdestaque[slidehero];
    let capa = document.getElementById("hero-capa");
    let caixaminiaturas = document.getElementById("hero-prints");
    let titulo = document.getElementById("hero-titulo");
    let empresa = document.getElementById("hero-empresa");
    let preconovo = document.getElementById("hero-preco-novo");
    let precoantigo = document.getElementById("hero-preco-antigo");
    let etiqdesc = document.getElementById("hero-badge");

    if (capa == null || caixaminiaturas == null || linkcapahero == null) {
        return;
    }

    trocarImagem(capa, jogo.capa);
    capa.alt = jogo.nome;
    linkcapahero.href = "#?id=" + jogo.id;
    linkcapahero.dataset.jogoId = jogo.id;
    titulo.textContent = jogo.nome;
    empresa.textContent = jogo.empresa + " - " + jogo.categoria;
    preconovo.textContent = "R$ " + precfinalcalc(jogo).toFixed(2);

    let desconto = Number(jogo.desconto);
    if (desconto > 0) {
        etiqdesc.hidden = false;
        etiqdesc.textContent = "-" + desconto + "%";
        precoantigo.hidden = false;
        precoantigo.textContent = "R$ " + Number(jogo.preco).toFixed(2);
    } else {
        etiqdesc.hidden = true;
        precoantigo.hidden = true;
    }

    let imagens = jogo.screenshots;
    if (imagens == null || imagens.length == 0) {
        imagens = [jogo.capa];
    }

    caixaminiaturas.innerHTML = "";
    for (let i = 0; i < imagens.length && i < 4; i++) {
        let miniatura = document.createElement("img");
        miniatura.src = imagens[i];
        miniatura.alt = "Imagem de " + jogo.nome;
        caixaminiaturas.appendChild(miniatura);

        miniatura.addEventListener("mouseenter", function() {
            trocarImagem(capa, miniatura.src);
        });
        miniatura.addEventListener("mouseleave", function() {
            trocarImagem(capa, jogo.capa);
        });
    }

    btncomphero.onclick = function() {
        addjogocar(jogo.id);
        if (logado) {
            ircarrinho();
        }
    };
}

linkcapahero.addEventListener("click", function(evento) {
    evento.preventDefault();
    verjogo(Number(linkcapahero.dataset.jogoId));
});

function mostrarHeroAnterior() {
    slidehero = slidehero - 1;
    atualizarHero();
}

function mostrarProximoHero() {
    slidehero = slidehero + 1;
    atualizarHero();
}

if (btnanthero != null) {
    btnanthero.addEventListener("click", mostrarHeroAnterior);
}
if (btnproxhero != null) {
    btnproxhero.addEventListener("click", mostrarProximoHero);
}



atualizarHero();


