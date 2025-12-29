import { describe, test, expect } from 'bun:test';
import { formatMessage, formatNumber, formatPercent } from './formatter';
import type { CoinData } from './types';

describe('Message Formatter', () => {
  const mockCoin: CoinData = {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    emoji: '🪙',
    price: 42156.78,
    marketCap: 824500000000,
    fdv: 885200000000,
    volume24h: 28400000000,
    priceChange1h: 0.45,
    priceChange24h: 3.45,
    priceChange7d: 8.32,
    chartUrl: 'https://example.com/chart',
  };

  test('formatNumber abbreviates trillions', () => {
    expect(formatNumber(1000000000000)).toBe('$1.0T');
    expect(formatNumber(2500000000000)).toBe('$2.5T');
  });

  test('formatNumber abbreviates billions', () => {
    expect(formatNumber(824500000000)).toBe('$824.5B');
    expect(formatNumber(28400000000)).toBe('$28.4B');
  });

  test('formatNumber abbreviates millions', () => {
    expect(formatNumber(5600000)).toBe('$5.6M');
  });

  test('formatNumber formats small numbers', () => {
    expect(formatNumber(42156.78)).toBe('$42,156.78');
    expect(formatNumber(1234.56)).toBe('$1,234.56');
  });

  test('formatNumber handles zero', () => {
    expect(formatNumber(0)).toBe('$0.00');
  });

  test('formatPercent adds sign and emoji', () => {
    expect(formatPercent(3.45)).toContain('🟢');
    expect(formatPercent(3.45)).toContain('+3.45%');
    expect(formatPercent(-1.23)).toContain('🔴');
    expect(formatPercent(-1.23)).toContain('-1.23%');
  });

  test('formatPercent handles null', () => {
    expect(formatPercent(null)).toBe('N/A');
  });

  test('formatMessage creates two-tier structure', () => {
    const message = formatMessage([mockCoin]);

    expect(message).toContain('Bitcoin');
    expect(message).toContain('BTC');
    expect(message).toContain('$42,156.78');
    expect(message).toContain('Market Cap');
    expect(message).toContain('$824.5B');
  });
});
