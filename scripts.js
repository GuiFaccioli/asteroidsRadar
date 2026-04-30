const dataInicialInput = document.getElementById("dataInicial");
const dataFinalInput = document.getElementById("dataFinal");
const buscarBtn = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");

// Dados dos meteoros

// mais informacoes = nasa_jpl_url

// pes = nnear_earth_objects["2026-04-30"][0].estimated_diameter.feet

// perigoso? = "is_potentially_hazardous_asteroid": false,

async function buscarAsteroides(dataInicial, dataFinal) {
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${dataInicial}&end_date=${dataFinal}&api_key=XaV2JJvNkm1bGhRpMVH7axhtOgRko1jGPZFkxtX2`;

  const resposta = await fetch(url);
  const dados = await resposta.json();

  console.log(dados);
}

buscarBtn.addEventListener("click", () => {
  const dataInicial = dataInicialInput.value;
  const dataFinal = dataFinalInput.value;

  buscarAsteroides(dataInicial, dataFinal);
  const quantidadePerto = document.getElementById("quantidadePerto")
    .innerHTML`x`;
  quantidadePerto;
});

// funcao para renderizar os asteroides que carregaram com range de data que o usuario selecionou

function renderizarCards(lista) {
  container.innerHTML = "";
  lista.forEach((asteroide) => {
    const card = document.createElement("div");
    card.classList.add("cardPadrao");
    card.innerHTML = `
        <h1 class="nomeAsteroide"> ${asteroide.name} </h1>
        <p class=" "> ${asteroide.perigo}. </p>
        <p>  class =" " ${asteroide.tamanho}</p>
        <p>  class =" " ${asteroide.velocidade}</p>
        <p>  class =" " ${asteroide.altura}</p>
`;
    container.appendChild(card);
  });
}
