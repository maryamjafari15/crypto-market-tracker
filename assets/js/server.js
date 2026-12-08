//assets//

export let currentOffset = 0;
let limit = 20;

export function updateCurrentoffset(nextoffsets) {
  currentOffset += nextoffsets;
}

export async function getAssetslist() {
  let assetsUrl = "https://api.coinpaprika.com/v1/tickers?quotes=USD";

  let response = await fetch(assetsUrl);
  let body = await response.json();

  return body.slice(0, 20);
}

//exchanges//

export async function getExchangeslist() {
  let baseUrl = "https://api.coinpaprika.com/v1";
  let exchangesUrl = baseUrl + "/exchanges";

  let response = await fetch(exchangesUrl);
  let body = await response.json();

  return body;
}

export async function getMarketlist() {
  let baseUrl = "https://api.coinpaprika.com/v1";
  let MarketssUrl = baseUrl + "/markets";
  let response = await fetch(MarketssUrl);
  let body = await response.json();

  return body.data;
}
