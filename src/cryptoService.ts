export interface CryptoPriceResponse {
  bitcoin?: { usd: number };
  ethereum?: { usd: number };
  solana?: { usd: number };
}

const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd";

export async function fetchCryptoPrices(): Promise<CryptoPriceResponse> {
  const response = await fetch(COINGECKO_URL);

  if (!response.ok) {
    throw new Error(`CoinGecko request failed with status ${response.status}`);
  }

  const data = (await response.json()) as CryptoPriceResponse;
  return data;
}