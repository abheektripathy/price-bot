export interface CoinConfig {
  id: string;
  symbol: string;
  name: string;
  emoji: string;
}

export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  emoji: string;
  price: number;
  marketCap: number;
  fdv: number | null;
  volume24h: number;
  priceChange1h: number | null;
  priceChange24h: number;
  priceChange7d: number | null;
  chartUrl: string;
}

export interface CoinGeckoApiResponse {
  [key: string]: {
    usd: number;
    usd_market_cap: number;
    usd_24h_vol: number;
    usd_24h_change: number;
    usd_1h_change?: number;
    usd_7d_change?: number;
  };
}

export const COINS: CoinConfig[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', emoji: '🪙' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', emoji: '⚡' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', emoji: '◎' },
  { id: 'avail', symbol: 'AVAIL', name: 'Avail', emoji: '🔷' },
];
