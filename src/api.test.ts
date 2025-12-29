import { describe, test, expect } from 'bun:test';
import { fetchCoinData } from './api';
import { COINS } from './types';

describe('CoinGecko API Client', () => {
  test('fetchCoinData returns data for all coins', async () => {
    const data = await fetchCoinData();

    expect(data).toBeArrayOfSize(4);
    expect(data[0]).toHaveProperty('price');
    expect(data[0]).toHaveProperty('marketCap');
    expect(data[0]).toHaveProperty('symbol');
  });

  test('fetchCoinData handles missing optional fields', async () => {
    const data = await fetchCoinData();

    // FDV and some price changes might be null
    data.forEach(coin => {
      expect(typeof coin.price).toBe('number');
      expect(typeof coin.priceChange24h).toBe('number');
    });
  });
});
