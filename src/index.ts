import 'dotenv/config';
import { fetchCoinData } from './api';
import { formatMessage } from './formatter';
import { sendMessage, sendCharts } from './telegram';

async function main() {
  console.log('🚀 Starting crypto price bot...');

  // Validate environment variables
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    console.error('❌ Missing required environment variables: TELEGRAM_BOT_TOKEN and/or TELEGRAM_CHAT_ID');
    process.exit(1);
  }

  // Fetch coin data
  console.log('📡 Fetching data from CoinGecko...');
  const coins = await fetchCoinData();

  if (coins.length === 0) {
    console.error('❌ Failed to fetch coin data');
    process.exit(1);
  }

  console.log(`✅ Fetched data for ${coins.length} coins`);

  // Format message
  console.log('📝 Formatting message...');
  const message = formatMessage(coins);

  // Send message
  console.log('📤 Sending message to Telegram...');
  const messageSent = await sendMessage(message);

  if (!messageSent) {
    console.error('❌ Failed to send message');
    process.exit(1);
  }

  // Send charts
  console.log('📊 Sending chart images...');
  const chartUrls = coins.map(c => c.chartUrl);
  const chartsSent = await sendCharts(chartUrls);

  if (!chartsSent) {
    console.warn('⚠️  Failed to send charts (non-critical)');
  }

  console.log('✅ Crypto price update completed successfully!');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
