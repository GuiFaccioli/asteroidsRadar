const filtroNomeInput = document.getElementById("filtroNome");
const filtroRiscoInput = document.getElementById("filtroRisco");
const filtroTamanhoInput = document.getElementById("filtroTamanho");
const resultado = document.getElementById("resultado");
const quantidadePerto = document.getElementById("quantidadePerto");
const periodoDados = document.getElementById("periodoDados");
const carregarMaisBtn = document.getElementById("carregarMaisBtn");

const API_KEY = "DEMO_KEY";
let asteroidesCarregados = [];
let paginaAtual = 0;
let totalCatalogado = 0;
let totalPaginas = 1;
let carregandoAsteroides = false;

async function buscarAsteroides(pagina = 0) {
  if (carregandoAsteroides) {
    return;
  }

  carregandoAsteroides = true;
  carregarMaisBtn.disabled = true;
  carregarMaisBtn.textContent = pagina === 0 ? "Carregando..." : "Carregando mais...";

  const url = `https://api.nasa.gov/neo/rest/v1/neo/browse?page=${pagina}&api_key=${API_KEY}`;

  if (pagina === 0) {
    resultado.innerHTML = '<p class="mensagem">Carregando asteroides...</p>';
    quantidadePerto.textContent = "...";
  }

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.error_message || "Nao foi possivel buscar asteroides.");
    }

    const listaCompletaDeAsteroides = dados.near_earth_objects || [];
    totalCatalogado = dados.page?.total_elements || totalCatalogado;
    totalPaginas = dados.page?.total_pages || totalPaginas;
    paginaAtual = dados.page?.number ?? pagina;
    const detalhesAsteroides = await buscarDetalhesAsteroides(listaCompletaDeAsteroides);

    asteroidesCarregados = pagina === 0
      ? detalhesAsteroides
      : [...asteroidesCarregados, ...detalhesAsteroides];

    atualizarResumoCatalogo();
    aplicarFiltros();
  } catch (erro) {
    if (pagina === 0) {
      quantidadePerto.textContent = "0";
      resultado.innerHTML = `<p class="mensagem erro">${erro.message}</p>`;
    } else {
      periodoDados.textContent = erro.message;
    }
  } finally {
    carregandoAsteroides = false;
    atualizarBotaoCarregarMais();
  }
}

async function buscarDetalhesAsteroides(lista) {
  const promessas = lista.map(async (asteroide) => {
    if (asteroide.orbital_data && asteroide.close_approach_data?.length) {
      return asteroide;
    }

    try {
      const resposta = await fetch(`https://api.nasa.gov/neo/rest/v1/neo/${asteroide.id}?api_key=${API_KEY}`);

      if (!resposta.ok) {
        return asteroide;
      }

      const detalhes = await resposta.json();

      return {
        ...asteroide,
        orbital_data: detalhes.orbital_data,
        close_approach_data: detalhes.close_approach_data?.length
          ? detalhes.close_approach_data
          : asteroide.close_approach_data,
      };
    } catch (erro) {
      return asteroide;
    }
  });

  return Promise.all(promessas);
}

function carregarAsteroidesIniciais() {
  periodoDados.textContent = "Catalogo geral NASA NEO: carregando primeira pagina";
  buscarAsteroides();
}

function atualizarResumoCatalogo() {
  periodoDados.textContent = totalCatalogado
    ? `Catalogo geral NASA NEO: ${asteroidesCarregados.length} de ${formatarNumero(totalCatalogado, 0)} objetos carregados`
    : `Catalogo geral NASA NEO: ${asteroidesCarregados.length} objetos carregados`;
}

function atualizarBotaoCarregarMais() {
  const catalogoCompleto = totalCatalogado > 0 && asteroidesCarregados.length >= totalCatalogado;
  const chegouNaUltimaPagina = paginaAtual + 1 >= totalPaginas;

  carregarMaisBtn.disabled = catalogoCompleto || chegouNaUltimaPagina;
  carregarMaisBtn.textContent = catalogoCompleto || chegouNaUltimaPagina
    ? "Catalogo carregado"
    : "Carregar mais asteroides";
}

function obterDadosVisuais(diametroMedio) {
  if (diametroMedio < 0.08) {
    return { classe: "asteroideTamanho1", imagem: "asteroid-1.png", tamanho: 58, categoria: "pequeno" };
  }

  if (diametroMedio < 0.25) {
    return { classe: "asteroideTamanho2", imagem: "asteroid-2.png", tamanho: 76, categoria: "pequeno" };
  }

  if (diametroMedio < 0.6) {
    return { classe: "asteroideTamanho3", imagem: "asteroid-3.png", tamanho: 96, categoria: "medio" };
  }

  if (diametroMedio < 1.2) {
    return { classe: "asteroideTamanho4", imagem: "asteroid-4.png", tamanho: 116, categoria: "grande" };
  }

  return { classe: "asteroideTamanho5", imagem: "asteroid-5.png", tamanho: 138, categoria: "grande" };
}

function obterDiametroMedio(asteroide) {
  const diametroMinimo = asteroide.estimated_diameter.kilometers.estimated_diameter_min;
  const diametroMaximo = asteroide.estimated_diameter.kilometers.estimated_diameter_max;

  return (diametroMinimo + diametroMaximo) / 2;
}

function obterUltimaPassagem(asteroide) {
  const hoje = new Date();
  const passagens = (asteroide.close_approach_data || []).filter((passagem) => passagem.orbiting_body === "Earth");

  return passagens
    .filter((passagem) => new Date(passagem.close_approach_date) < hoje)
    .sort((a, b) => new Date(b.close_approach_date) - new Date(a.close_approach_date))[0];
}

function obterProximaPassagem(asteroide) {
  const hoje = new Date();
  const passagens = (asteroide.close_approach_data || []).filter((passagem) => passagem.orbiting_body === "Earth");

  return passagens
    .filter((passagem) => new Date(passagem.close_approach_date) >= hoje)
    .sort((a, b) => new Date(a.close_approach_date) - new Date(b.close_approach_date))[0] || passagens[0];
}

function aplicarFiltros() {
  const termo = filtroNomeInput.value.trim().toLowerCase();
  const risco = filtroRiscoInput.value;
  const tamanho = filtroTamanhoInput.value;

  const filtrados = asteroidesCarregados.filter((asteroide) => {
    const diametroMedio = obterDiametroMedio(asteroide);
    const dadosVisuais = obterDadosVisuais(diametroMedio);
    const bateNome = asteroide.name.toLowerCase().includes(termo);
    const bateRisco =
      risco === "todos" ||
      (risco === "perigosos" && asteroide.is_potentially_hazardous_asteroid) ||
      (risco === "seguros" && !asteroide.is_potentially_hazardous_asteroid);
    const bateTamanho = tamanho === "todos" || dadosVisuais.categoria === tamanho;

    return bateNome && bateRisco && bateTamanho;
  });

  quantidadePerto.textContent = filtrados.length;
  renderizarCards(filtrados);
}

function formatarNumero(numero, casas = 2) {
  return Number(numero).toLocaleString("pt-BR", {
    maximumFractionDigits: casas,
    minimumFractionDigits: casas,
  });
}

function formatarDataNASA(data) {
  if (!data) {
    return "Nao informado";
  }

  return data;
}

function renderizarCards(lista) {
  resultado.innerHTML = "";

  if (!lista.length) {
    resultado.innerHTML = '<p class="mensagem">Nenhum asteroide encontrado com esses filtros.</p>';
    return;
  }

  lista.forEach((asteroide) => {
    const card = document.createElement("div");
    const diametroMinimo = asteroide.estimated_diameter.kilometers.estimated_diameter_min;
    const diametroMaximo = asteroide.estimated_diameter.kilometers.estimated_diameter_max;
    const diametroMedio = obterDiametroMedio(asteroide);
    const proximaPassagem = obterProximaPassagem(asteroide);
    const ultimaPassagem = obterUltimaPassagem(asteroide);
    const distanciaKm = Number(proximaPassagem?.miss_distance.kilometers || 0);
    const velocidadeKmH = Number(proximaPassagem?.relative_velocity.kilometers_per_hour || 0);
    const primeiraObservacao = asteroide.orbital_data?.first_observation_date;
    const perigoso = asteroide.is_potentially_hazardous_asteroid ? "Sim" : "Nao";
    const dadosVisuais = obterDadosVisuais(diametroMedio);

    card.classList.add("cardPadrao", dadosVisuais.classe);

    if (asteroide.is_potentially_hazardous_asteroid) {
      card.classList.add("cardPerigoso");
    }

    card.innerHTML = `
      <div class="asteroidePalco" style="--asteroid-size: ${dadosVisuais.tamanho}px">
        <span class="pedrinha pedrinha1"></span>
        <span class="pedrinha pedrinha2"></span>
        <span class="pedrinha pedrinha3"></span>
        <span class="fogo"></span>
        <img
          class="asteroideImagem"
          src="../assets/${dadosVisuais.imagem}"
          alt=""
          aria-hidden="true"
        />
      </div>
      <h1 class="nomeAsteroide">${asteroide.name}</h1>
      <p><span>Potencialmente perigoso:</span> ${perigoso}</p>
      <p><span>Diametro:</span> ${formatarNumero(diametroMinimo)} km - ${formatarNumero(diametroMaximo)} km</p>
      <p><span>Velocidade:</span> ${formatarNumero(velocidadeKmH, 0)} km/h</p>
      <p><span>Descoberto / primeira observacao:</span> ${formatarDataNASA(primeiraObservacao)}</p>
      <p><span>Ultima passagem perto da Terra:</span> ${formatarDataNASA(ultimaPassagem?.close_approach_date_full || ultimaPassagem?.close_approach_date)}</p>
      <p><span>Fonte:</span> <a href="${asteroide.nasa_jpl_url}" target="_blank">NASA</a></p>
      ${
        asteroide.is_potentially_hazardous_asteroid
          ? `
            <div class="detalhesPerigo">
              <strong>Alerta de aproximacao</strong>
              <p>Proxima passagem: ${formatarDataNASA(proximaPassagem?.close_approach_date_full || proximaPassagem?.close_approach_date)}</p>
              <p>Distancia minima: ${formatarNumero(distanciaKm, 0)} km</p>
              <p>Magnitude absoluta: ${formatarNumero(asteroide.absolute_magnitude_h)}</p>
              <p>Orbita observada: ${proximaPassagem?.orbiting_body || "Terra"}</p>
            </div>
          `
          : ""
      }
    `;

    resultado.appendChild(card);
  });
}

[filtroNomeInput, filtroRiscoInput, filtroTamanhoInput].forEach((filtro) => {
  filtro.addEventListener("input", aplicarFiltros);
  filtro.addEventListener("change", aplicarFiltros);
});

carregarMaisBtn.addEventListener("click", () => {
  buscarAsteroides(paginaAtual + 1);
});

carregarAsteroidesIniciais();
