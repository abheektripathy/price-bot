import type { CoinData } from './types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000_000_000) {
    return `$${(num / 1_000_000_000_000).toFixed(1)}T`;
  }
  if (num >= 1_000_000_000) {
    return `$${(num / 1_000_000_000).toFixed(1)}B`;
  }
  if (num >= 1_000_000) {
    return `$${(num / 1_000_000).toFixed(1)}M`;
  }
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatPercent(percent: number | null): string {
  if (percent === null) return 'N/A';

  const emoji = percent >= 0 ? '🟢' : '🔴';
  const arrow = percent >= 0 ? '↗️' : '↘️';
  const sign = percent >= 0 ? '+' : '';

  return `${emoji} ${arrow} ${sign}${percent.toFixed(2)}%`;
}

export function formatMessage(coins: CoinData[]): string {
  // Tier 1: Quick Overview
  const quickOverview = coins.map(coin => {
    return `${coin.emoji} <b>${escapeHtml(coin.name)} (${escapeHtml(coin.symbol)})</b>\n💰 ${formatNumber(coin.price)}\n${formatPercent(coin.priceChange24h)} (24h)`;
  }).join('\n\n');

  // Tier 2: Detailed Analysis
  const detailedAnalysis = coins.map(coin => {
    const change1h = coin.priceChange1h !== null ? `${coin.priceChange1h >= 0 ? '+' : ''}${coin.priceChange1h.toFixed(2)}%` : 'N/A';
    const change7d = coin.priceChange7d !== null ? `${coin.priceChange7d >= 0 ? '+' : ''}${coin.priceChange7d.toFixed(2)}%` : 'N/A';

    return `<b>${escapeHtml(coin.symbol)}:</b>\n  Market Cap: ${formatNumber(coin.marketCap)}\n  FDV: ${coin.fdv !== null ? formatNumber(coin.fdv) : 'N/A'}\n  24h Volume: ${formatNumber(coin.volume24h)}\n  1h: ${change1h} | 7d: ${change7d}`;
  }).join('\n\n');

  const separator = '━━━━━━━━━━━━━━━━';
  const detailedHeader = '📊 <b>Detailed Metrics</b>';

  return `${quickOverview}\n\n${separator}\n${detailedHeader}\n\n<i>${detailedAnalysis}</i>`;
}
