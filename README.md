# Stock Price Alert Monitor

A Python tool that monitors stocks with market cap over $50 billion and sends alerts when prices move more than 5%.

## Features

- **Market Cap Filtering**: Only monitors stocks above your specified market cap threshold (default: $50B)
- **Price Movement Detection**: Alerts on price changes exceeding your threshold (default: 5%)
- **Multiple Notification Methods**:
  - Console output (default)
  - Email notifications
  - Webhook integration
- **Configurable**: Customize thresholds, check intervals, and stock lists
- **Duplicate Alert Prevention**: Smart logic to avoid repeated alerts for the same movement
- **Continuous or One-Time**: Run as a daemon or perform single checks

## Requirements

- Python 3.7+
- Internet connection for stock data

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure the tool (see Configuration section below)

## Quick Start

### Run with default settings (console notifications):
```bash
python stock_monitor.py
```

### Run a single check:
```bash
python stock_monitor.py --once
```

### Use a custom configuration file:
```bash
python stock_monitor.py --config my_config.json
```

## Configuration

Edit `config.json` to customize the tool:

```json
{
  "market_cap_threshold_bn": 50,          // Market cap threshold in billions
  "price_change_threshold_percent": 5,     // Alert threshold percentage
  "check_interval_minutes": 5,             // How often to check (continuous mode)
  "notification": {
    "type": "console"                      // Options: "console", "email", "webhook"
  },
  "stocks_to_monitor": [                   // List of stock symbols to monitor
    "AAPL", "MSFT", "GOOGL", ...
  ]
}
```

### Notification Methods

#### Console (Default)
No additional setup required. Alerts print to terminal.

```json
"notification": {
  "type": "console"
}
```

#### Email
Configure email settings in `config.json`:

```json
"notification": {
  "type": "email",
  "email": {
    "smtp_server": "smtp.gmail.com",
    "smtp_port": 587,
    "sender_email": "your-email@gmail.com",
    "sender_password": "your-app-password",
    "recipient_email": "recipient@example.com"
  }
}
```

For Gmail, you'll need to use an [App Password](https://support.google.com/accounts/answer/185833).

#### Webhook
Send alerts to any webhook endpoint:

```json
"notification": {
  "type": "webhook",
  "webhook_url": "https://your-webhook-url.com/endpoint"
}
```

The webhook receives JSON payloads like:
```json
{
  "alert_type": "stock_price_movement",
  "timestamp": "2026-01-16T10:30:00",
  "data": {
    "symbol": "AAPL",
    "company_name": "Apple Inc.",
    "market_cap_bn": 3200.5,
    "current_price": 185.25,
    "previous_close": 175.50,
    "price_change_percent": 5.56
  }
}
```

## Stock List

The default configuration includes major US stocks with >$50B market cap. You can:

- **Add stocks**: Include any valid stock symbol (e.g., "TSLA", "NVDA")
- **Remove stocks**: Delete symbols you don't want to monitor
- **International stocks**: Include non-US symbols if supported by Yahoo Finance

## How It Works

1. **Fetches Data**: Uses Yahoo Finance API to get current price, previous close, and market cap
2. **Filters by Market Cap**: Only processes stocks above your threshold
3. **Calculates Change**: Compares current price to previous close
4. **Sends Alerts**: Notifies when absolute change exceeds threshold
5. **Prevents Duplicates**: Tracks alerted prices to avoid spam

## Example Output

```
[2026-01-16 10:30:45] Checking 45 stocks...

============================================================
🚨 STOCK ALERT - 2026-01-16 10:30:52
============================================================
Symbol: AAPL
Company: Apple Inc.
Market Cap: $3,200.50B
Previous Close: $175.50
Current Price: $185.25
Change: +5.56%
============================================================

✓ Check complete. 1 alert(s) sent.
Sleeping for 5 minutes...
```

## Usage Tips

### Development/Testing
- Use `--once` flag for single checks
- Start with console notifications to verify setup
- Test with a small stock list first

### Production
- Run in continuous mode for real-time monitoring
- Use screen/tmux or a process manager (systemd, supervisor)
- Consider email/webhook notifications for remote alerts
- Adjust `check_interval_minutes` based on your needs (5-15 min recommended)

### Running as a Background Service

Using screen:
```bash
screen -S stock-monitor
python stock_monitor.py
# Press Ctrl+A then D to detach
# Reattach with: screen -r stock-monitor
```

Using nohup:
```bash
nohup python stock_monitor.py > stock_monitor.log 2>&1 &
```

## Troubleshooting

**No data for certain stocks**
- Verify the symbol is correct on Yahoo Finance
- Some stocks may have limited API data

**Rate limiting errors**
- Reduce the number of stocks monitored
- Increase `check_interval_minutes`
- The tool includes 0.5s delays between stocks

**Email notifications not working**
- Check SMTP settings and credentials
- For Gmail, ensure "Less secure app access" is enabled or use App Passwords
- Verify firewall allows SMTP connections

**Missing price data**
- The tool tries multiple data sources (info API and historical data)
- Some stocks may have delayed data outside market hours

## Advanced Configuration

### Custom Market Hours
The tool checks 24/7 by default. To only run during market hours, wrap the script with a scheduler (cron, systemd timer, etc.)

### Multiple Configurations
Run separate instances with different configs:
```bash
python stock_monitor.py --config tech_stocks.json &
python stock_monitor.py --config finance_stocks.json &
```

### Logging
Redirect output to a file for record keeping:
```bash
python stock_monitor.py 2>&1 | tee stock_monitor.log
```

## License

This tool is provided as-is for personal use. Market data from Yahoo Finance.

## Disclaimer

This tool is for informational purposes only. Not financial advice. Always verify data independently before making investment decisions.
