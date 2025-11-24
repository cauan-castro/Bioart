let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input"); 

// Variável global para armazenar todos os artigos
let dados = [];

// Carrega os dados assim que a página abre e exibe tudo
async function carregarArtigosIniciais() {
  try {
    // Faz a requisição ao arquivo JSON
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    
    // Assim que os dados chegarem, exibe TODOS eles na tela
    renderCard(dados); 
  } catch (erro) {
    console.error("Erro ao carregar os dados:", erro);
    cardContainer.innerHTML = "<p>Erro ao carregar a base de dados.</p>";
  }
}

// Função que renderiza os cards
function renderCard(listaDeDados) {
  cardContainer.innerHTML = ""; // Limpa o container

  if (listaDeDados.length === 0) {
    cardContainer.innerHTML = "<p>Nenhum artigo encontrado. Tente outro termo.</p>";
    return;
  }

  for (let dado of listaDeDados) {
    let article = document.createElement("article");
    article.classList.add("card");
    
    article.innerHTML = `
      <h2>${dado.nome}</h2>
      <p class="descricao-meta">${dado.descricao}</p>
      <a href="${dado.link}" target="_blank">Saiba mais</a>
    `;
    
    cardContainer.appendChild(article);
  }
}

// Função pesquisar
function pesquisar() {
  // Se os dados ainda não chegaram (internet lenta), não faz nada
  if (dados.length === 0) {
    alert("Os dados ainda estão carregando, aguarde um momento.");
    return;
  }

  let termoPesquisa = campoBusca.value.toLowerCase();

  // Filtra a lista GLOBAL 'dados'
  let resultadosFiltrados = dados.filter(dado => {
    let nome = dado.nome.toLowerCase();
    let descricao = dado.descricao.toLowerCase();
    return nome.includes(termoPesquisa) || descricao.includes(termoPesquisa);
  });

  // Renderiza apenas o que foi encontrado
  renderCard(resultadosFiltrados);
}

// Executa o carregamento assim que a janela (window) carregar
window.onload = carregarArtigosIniciais;
