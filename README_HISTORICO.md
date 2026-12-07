# Automatização da análise oceanográfica de Gezani

O workflow `Update Gezani ocean diagnostics` descarrega os dados de Copernicus Marine GLORYS, NOAA CoastWatch e ERA5, calcula as estatísticas das fases do evento e atualiza `data/gezani-ocean-analysis.json`. A página apresenta os resultados desse ficheiro; não é necessário preencher a tabela manualmente.

## Configuração inicial — uma vez

1. Na página do projeto GitHub, abre **Settings → Secrets and variables → Actions** e cria estes *repository secrets*:
   - `COPERNICUSMARINE_SERVICE_USERNAME`
   - `COPERNICUSMARINE_SERVICE_PASSWORD`
   - `CDS_API_KEY`
2. Usa o nome de utilizador e a palavra-passe da tua conta Copernicus Marine. Para `CDS_API_KEY`, usa o token da tua conta Copernicus Climate Data Store (CDS), não o da conta Marine.
3. Na página do conjunto [ERA5 single levels](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels), inicia sessão e aceita os termos de utilização, se o portal o pedir. Confirma também que a tua conta Marine tem acesso ao produto GLORYS.
4. Em **Settings → Actions → General → Workflow permissions**, ativa **Read and write permissions** para permitir ao workflow publicar o JSON.
5. Carrega os ficheiros desta atualização para o branch `main`, depois abre **Actions → Update Gezani ocean diagnostics → Run workflow** para a primeira execução.

Não coloques tokens ou palavras-passe no código, nos ficheiros do site, nos registos de execução ou nesta conversa. O acesso à clorofila NOAA é público; não requer segredo.

## Automatização e resultados

Após a execução inicial, o GitHub Actions volta a descarregar e calcular os dados mensalmente (dia 1, 07:43 UTC) e também permite uma execução manual. O JSON inclui a hora da recolha e é publicado pelo workflow normal do GitHub Pages após o commit automático.

O estudo considera 1–28 de fevereiro de 2026 e apresenta três fases:

| Fase | Datas UTC |
|---|---|
| Antes | 8–9 fevereiro |
| Ciclone | 10–16 fevereiro |
| Depois | 17–18 fevereiro |

Para Beira, Inhambane/Tofo, Xai-Xai e Maputo, o relatório inclui:

- GLORYS: média diária de SST, U e V, velocidade média instantânea e velocidade da corrente média vetorial. Estas duas medidas de velocidade são distintas; a primeira calcula a magnitude de cada par U/V antes da média.
- NOAA DINEOF: clorofila-a média diária em mg m⁻³. O processo procura um pixel válido próximo e regista as coordenadas, a distância e o número de amostras utilizadas.
- ERA5: máximo horário de altura significativa das ondas (Hs) e período médio das ondas em cada fase e em fevereiro, com a data/hora UTC do máximo. O teste do pico de 16 fevereiro compara o máximo entre os quatro pontos de referência; não representa o máximo de todo o Canal de Moçambique.

O algoritmo usa o ponto de grelha válido mais próximo que tenha dados em todas as fases. Regista as coordenadas efetivamente usadas e a distância ao ponto costeiro pedido: GLORYS até 60 km; ERA5 até 60 km; NOAA começa numa pesquisa de 0,2° e expande até 0,6°. Um ponto sem amostras suficientes fica explicitamente marcado como indisponível e o resultado geral como parcial. Não se inventam valores quando uma fonte não fornece dados.

## Fontes e limitações

- [Copernicus Marine GLORYS12V1](https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_PHY_001_030/description): reanálise diária de temperatura e correntes, não uma observação direta em cada ponto.
- [NOAA CoastWatch VIIRS/OLCI DINEOF](https://coastwatch.noaa.gov/erddap/info/noaacwNPPN20S3ASCIDINEOF2kmDaily/index.html): produto diário global de clorofila-a a 2 km, com preenchimento de lacunas que pode suavizar sinais de curta duração.
- [Copernicus ERA5](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels): reanálise horária de ondas numa grelha mais grosseira do que a linha costeira; as coordenadas e distâncias do ponto usado são mostradas.

Os resultados são cálculos reproduzíveis para fins académicos, não previsões nem avisos oficiais. A seleção de um pixel costeiro não elimina as limitações de resolução espacial, reanálise, cobertura ou validação dos produtos. Interpreta os valores em conjunto e não atribuas causalidade apenas com base em coincidência temporal.
