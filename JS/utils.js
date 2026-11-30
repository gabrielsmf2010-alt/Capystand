const CHAVE_JOGOS = "capystand_jogos";
const CHAVE_CARRINHO = "capystand_carrinho";
const CHAVE_BIBLIOTECA = "capystand_biblioteca";
const CHAVE_SESSAO = "capystand_dev_logado";

const JOGOS_INICIAIS = [
  {
    id: 1,
    nome: "God of War",
    empresa: "Santa Monica Studio",
    categoria: "AÇÃO",
    preco: 199.90,
    desconto: 30,
    capa: "../img/god-of-war.jpg",
    screenshots: ["../img/god-of-war.jpg", "../img/god-of-war-2.jpg", "../img/god-of-war-3.jpg", "../img/god-of-war-4.jpg"],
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
    screenshots: ["../img/rdr2.jpg", "../img/rdr2-2.jpg", "../img/rdr2-3.jpg", "../img/rdr2-4.jpg"],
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
    screenshots: ["../img/eldenring.jpg", "../img/eldenring-2.jpg", "../img/eldenring-3.jpg", "../img/eldenring-4.jpg"],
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
    screenshots: ["../img/doom.jpg", "../img/doom-2.jpg", "../img/doom-3.jpg", "../img/doom-4.jpg"],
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
    screenshots: ["../img/re4.jpg", "../img/re4-2.jpg", "../img/re4-3.jpg", "../img/re4-4.jpg"],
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
    screenshots: ["../img/hades.jpg", "../img/hades-2.jpg", "../img/hades-3.jpg", "../img/hades-4.jpg"],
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
    screenshots: ["../img/eafc25.jpg", "../img/eafc25-2.jpg", "../img/eafc25-3.jpg", "../img/eafc25-4.jpg"],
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
    screenshots: ["../img/aoe4.jpg", "../img/aoe4-2.jpg", "../img/aoe4-3.jpg", "../img/aoe4-4.jpg"],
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
    screenshots: ["../img/forza5.jpg", "../img/forza5-2.jpg", "../img/forza5-3.jpg", "../img/forza5-4.jpg"],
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
    screenshots: ["../img/minecraft.jpg", "../img/minecraft-2.jpg", "../img/minecraft-3.jpg", "../img/minecraft-4.jpg"],
    descricao: "Explore mundos infinitos e construa desde simples casas até grandiosos castelos."
  }
];


function carregarJogos() {
  const dados = localStorage.getItem(CHAVE_JOGOS);
  if (dados) {
    const lista = JSON.parse(dados);
    if (Array.isArray(lista) && lista.length > 0) return lista;
  }
  localStorage.setItem(CHAVE_JOGOS, JSON.stringify(JOGOS_INICIAIS));
  return JOGOS_INICIAIS;
}

function salvarJogos(lista) {
  localStorage.setItem(CHAVE_JOGOS, JSON.stringify(lista));
}

function calcularPrecoFinal(jogo) {
  const desc = Number(jogo.desconto) || 0;
  return jogo.preco * (1 - desc / 100);
}

function carregarCarrinho() {
  return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
}

function salvarCarrinho(lista) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(lista));
  atualizarBadgeCarrinho();
}

function carregarBiblioteca() {
  return JSON.parse(localStorage.getItem(CHAVE_BIBLIOTECA)) || [];
}

function salvarBiblioteca(lista) {
  localStorage.setItem(CHAVE_BIBLIOTECA, JSON.stringify(lista));
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function atualizarBadgeCarrinho() {
  const badge = document.getElementById("quantidade-carrinho");
  if (badge) badge.textContent = carregarCarrinho().length;
}

function adicionarItemCarrinho(idJogo) {
  const jogo = carregarJogos().find(item => item.id == idJogo);
  if (!jogo) return;

  const carrinho = carregarCarrinho();
  if (!carrinho.some(item => item.id == jogo.id)) {
    carrinho.push({
      ...jogo,
      preco: calcularPrecoFinal(jogo)
    });
    salvarCarrinho(carrinho);
  }
}

atualizarBadgeCarrinho();
