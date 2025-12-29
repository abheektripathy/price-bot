import type { CoinData, CoinGeckoApiResponse } from './types';
import { COINS } from './types';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';
const REQUEST_TIMEOUT = 10000;

export async function fetchCoinData(): Promise<CoinData[]> {
  const ids = COINS.map(c => c.id).join(',');
  const url = `${COINGECKO_API_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true&include_1h_change=true&include_7d_change=true`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(`CoinGecko API error: ${response.status} ${response.statusText}`);
      return [];
    }

    const data: CoinGeckoApiResponse = await response.json();

    return COINS.map(coin => {
      const coinData = data[coin.id];

      if (!coinData) {
        console.error(`No data found for ${coin.id}`);
        return null;
      }

      return {
        id: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        emoji: coin.emoji,
        price: coinData.usd,
        marketCap: coinData.usd_market_cap,
        fdv: coinData.usd_market_cap, // CoinGecko simple API doesn't provide FDV separately
        volume24h: coinData.usd_24h_vol,
        priceChange1h: coinData.usd_1h_change ?? null,
        priceChange24h: coinData.usd_24h_change,
        priceChange7d: coinData.usd_7d_change ?? null,
        chartUrl: `https://www.coingecko.com/coins/${coin.id}/sparkline`,
      };
    }).filter((coin): coin is CoinData => coin !== null);
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      console.error('CoinGecko API request timeout');
    } else {
      console.error('Error fetching coin data:', error);
    }
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}
