# Crypto Price Telegram Bot

A GitHub Actions-powered bot that sends hourly cryptocurrency price updates to Telegram with rich formatting and chart images.

## Features

- **Hourly Updates**: Automated price checks every hour via GitHub Actions
- **Multi-Coin Support**: Tracks Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and Avail (AVAIL)
- **Rich Formatting**: Two-tier message layout with quick overview and detailed metrics
- **Chart Images**: Visual price charts from CoinGecko
- **Local Testing**: CLI mode for development and testing

## Setup

### 1. Create a Telegram Bot

1. Message [@BotFather](https://t.me/BotFather) on Telegram
2. Send `/newbot` and follow the instructions
3. Save the bot token provided

### 2. Get Your Chat ID

**Option A - Using your bot:**
1. Send any message to your bot
2. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for `"chat":{"id":YOUR_CHAT_ID}` in the response

**Option B - Using @userinfobot:**
1. Message [@userinfobot](https://t.me/userinfobot) on Telegram
2. It will reply with your user ID (this is your chat ID)

### 3. Configure GitHub Secrets

1. Go to your repository settings
2. Navigate to **Secrets and variables** → **Actions**
3. Add two secrets:
   - `TELEGRAM_BOT_TOKEN`: Your bot token from BotFather
   - `TELEGRAM_CHAT_ID`: Your chat ID from step 2

### 4. Enable GitHub Actions

1. Push this code to your GitHub repository
2. Go to the **Actions** tab
3. Enable workflows if prompted
4. The bot will run automatically every hour

## Local Development

### Prerequisites

- [Bun](https://bun.sh) installed

### Setup

```bash
# Install dependencies
bun install

# Copy environment template
cp .env.example .env

# Edit .env with your credentials
# TELEGRAM_BOT_TOKEN=your_token_here
# TELEGRAM_CHAT_ID=your_chat_id_here
```

### Run Locally

```bash
# Send a test message
bun run send
```

### Run Tests

```bash
bun test
```

## Project Structure

```
price-bot/
├── src/
│   ├── index.ts          # Main orchestrator
│   ├── api.ts            # CoinGecko API client
│   ├── formatter.ts      # Message formatting
│   ├── telegram.ts       # Telegram Bot API client
│   └── types.ts          # TypeScript definitions
├── .github/
│   └── workflows/
│       └── hourly-price.yml  # GitHub Action
├── docs/
│   └── plans/            # Design and implementation docs
└── README.md
```

## Message Format

The bot sends a two-tier message:

**Quick Overview (Top):**
- Coin name and symbol with emoji
- Current price
- 24h price change with colored indicators

**Detailed Metrics (Bottom):**
- Market capitalization
- Fully diluted valuation (FDV)
- 24h trading volume
- 1h and 7d price changes

**Chart Images:**
- 7-day price sparkline charts for each coin

## Data Source

- **API**: [CoinGecko](https://www.coingecko.com/en/api)
- **Rate Limits**: Free tier (30 calls/min, no API key required)
- **Update Frequency**: Hourly via GitHub Actions cron

## Error Handling

- Silent failures logged to GitHub Actions
- Missing data fields show as "N/A"
- Individual coin failures don't block other coins
- Network timeouts: 10 seconds

## License

MIT
