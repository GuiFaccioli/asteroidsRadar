const dataInicialInput = document.getElementById("dataInicial");
const dataFinalInput = document.getElementById("dataFinal");
const buscarBtn = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");
const quantidadePerto = document.getElementById("quantidadePerto");

async function buscarAsteroides(dataInicial, dataFinal) {
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${dataInicial}&end_date=${dataFinal}&api_key=XaV2JJvNkm1bGhRpMVH7axhtOgRko1jGPZFkxtX2`;

  const resposta = await fetch(url);
  const dados = await resposta.json();

  console.log(dados);
  console.log(dados.near_earth_objects);

  quantidadePerto.innerHTML = dados.element_count;

  const objetosPorData = dados.near_earth_objects;

  // Aqui vamos criar uma lista vazia.
  // Ela vai guardar TODOS os meteoros de TODAS as datas.
  const listaCompletaDeAsteroides = [];

  for (let data in objetosPorData) {
    const listaDoDia = objetosPorData[data];

    listaDoDia.forEach((meteoro) => {
      console.log(meteoro.name);

      // Cada meteoro encontrado será colocado dentro da lista completa
      listaCompletaDeAsteroides.push(meteoro);
    });
  }

  // Depois que a lista estiver pronta, mandamos ela para criar os cards
  renderizarCards(listaCompletaDeAsteroides);
}

// O evento de clique fica FORA da função buscarAsteroides
buscarBtn.addEventListener("click", () => {
  const dataInicial = dataInicialInput.value;
  const dataFinal = dataFinalInput.value;

  buscarAsteroides(dataInicial, dataFinal);
});

// Função para renderizar os asteroides que carregaram
function renderizarCards(lista) {
  resultado.innerHTML = "";

  lista.forEach((asteroide) => {
    const card = document.createElement("div");

    card.classList.add("cardPadrao");

    card.innerHTML = `
      <h1 class="nomeAsteroide">${asteroide.name}</h1>
      <p> Potencialmente perigoso? : ${asteroide.is_potentially_hazardous_asteroid} </p>
      <p> Proporção: ${asteroide.estimated_diameter.kilometers}</p>

      <p> Fonte: <a href="${asteroide.nasa_jpl_url}">NASA</a></p>
    `;

    resultado.appendChild(card);
  });
}
