import { describe, test, expect } from 'bun:test';
import { sendMessage, sendCharts } from './telegram';

describe('Telegram Client', () => {
  test('sendMessage requires bot token and chat ID', async () => {
    const originalToken = process.env.TELEGRAM_BOT_TOKEN;
    const originalChatId = process.env.TELEGRAM_CHAT_ID;

    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_CHAT_ID;

    const result = await sendMessage('test');
    expect(result).toBe(false);

    // Restore or delete based on original state
    if (originalToken !== undefined) {
      process.env.TELEGRAM_BOT_TOKEN = originalToken;
    }
    if (originalChatId !== undefined) {
      process.env.TELEGRAM_CHAT_ID = originalChatId;
    }
  });

  test('sendCharts requires valid URLs', async () => {
    const result = await sendCharts([]);
    expect(result).toBe(false);
  });
});
