# Asteroid Radar

Interface web para explorar asteroides proximos da Terra usando dados publicos da NASA NEO API.

O projeto mostra cards com dados reais, filtros rapidos e uma visualizacao mais divertida dos asteroides com animacoes no hover.

## O Que Tem

- Catalogo de asteroides da NASA carregado por paginas
- Botao para carregar mais objetos do catalogo
- Filtros por nome, risco e tamanho
- Cards com diametro, velocidade, primeira observacao e ultima passagem perto da Terra
- Destaque especial para asteroides potencialmente perigosos
- Visual inspirado em painel espacial/NASA
- Links do GitHub e LinkedIn no header

## Como Rodar

Abra o arquivo:

```text
pages/index.html
```

Tambem da para usar a extensao **Live Server** no VS Code.

## Estrutura

```text
AsteroidRadar/
├── assets/   imagens dos asteroides
├── pages/    HTML principal
├── scripts/  logica da API, filtros e cards
├── styles/   estilos e animacoes
└── README.md
```

## API

Os dados vem da NASA Near Earth Object Web Service:

```text
https://api.nasa.gov/
```

No codigo, a chave esta como:

```js
const API_KEY = "DEMO_KEY";
```

A `DEMO_KEY` funciona para testes, mas tem limite de uso. Para usar sua propria chave, crie uma no site da NASA API e troque esse valor no arquivo `scripts/scripts.js`.

## Deploy

Em construcao.

## Feito Por

Guilherme Faccioli

- GitHub: https://github.com/GuiFaccioli
- LinkedIn: https://www.linkedin.com/in/guilherme-faccioli-b8a46611a/
