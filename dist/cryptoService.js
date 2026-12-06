"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCryptoPrices = fetchCryptoPrices;
const COINGECKO_URL = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd";
async function fetchCryptoPrices() {
    const response = await fetch(COINGECKO_URL);
    if (!response.ok) {
        throw new Error(`CoinGecko request failed with status ${response.status}`);
    }
    const data = (await response.json());
    return data;
}
