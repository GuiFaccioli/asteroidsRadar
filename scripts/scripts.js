const dataInicialInput = document.getElementById("dataInicial");
const dataFinalInput = document.getElementById("dataFinal");
const buscarBtn = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");
const quantidadePerto = document.getElementById("quantidadePerto");



async function buscarAsteroides(dataInicial, dataFinal) {
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${dataInicial}&end_date=${dataFinal}&api_key=XaV2JJvNkm1bGhRpMVH7axhtOgRko1jGPZFkxtX2`;

  const resposta = await fetch(url);
  const dados = await resposta.json();

    console.log(dados)
    console.log(dados.near_earth_objects) 

  quantidadePerto.innerHTML = dados.element_count;
    
}

buscarBtn.addEventListener("click", () => {
  const dataInicial = dataInicialInput.value;
  const dataFinal = dataFinalInput.value;

  buscarAsteroides(dataInicial, dataFinal);


 
});

// funcao para renderizar os asteroides que carregaram com range de data que o usuario selecionou

function renderizarCards(lista) {
  container.innerHTML = "";
  lista.forEach((asteroide) => {
    const card = document.createElement("div");
    card.classList.add("cardPadrao");
    card.innerHTML = `
        <h1 class="nomeAsteroide"> ${dados.name} </h1>
       
`;
    container.appendChild(card);
  });
}
// Dados dos meteoros

// mais informacoes = nasa_jpl_url

// pes = nnear_earth_objects["2026-04-30"][0].estimated_diameter.feet

// perigoso? = "is_potentially_hazardous_asteroid": false,