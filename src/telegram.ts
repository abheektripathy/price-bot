const TELEGRAM_API_BASE = 'https://api.telegram.org';

export async function sendMessage(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variables');
    return false;
  }

  const url = `${TELEGRAM_API_BASE}/bot${token}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`Telegram API error: ${response.status} - ${error}`);
      return false;
    }

    console.log('Message sent successfully');
    return true;
  } catch (error) {
    console.error('Error sending Telegram message:', error);
    return false;
  }
}

export async function sendCharts(chartUrls: string[]): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variables');
    return false;
  }

  if (chartUrls.length === 0) {
    console.log('No chart URLs to send');
    return false;
  }

  const url = `${TELEGRAM_API_BASE}/bot${token}/sendMediaGroup`;

  try {
    const media = chartUrls.map(chartUrl => ({
      type: 'photo',
      media: chartUrl,
    }));

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        media: media,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`Telegram API error sending charts: ${response.status} - ${error}`);
      return false;
    }

    console.log(`Sent ${chartUrls.length} chart images successfully`);
    return true;
  } catch (error) {
    console.error('Error sending chart images:', error);
    return false;
  }
}
