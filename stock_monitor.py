#!/usr/bin/env python3
"""
Stock Price Alert Monitor
Monitors stocks with >$50B market cap and alerts on >5% price movements
"""
import json
import time
import sys
from datetime import datetime
from pathlib import Path
import yfinance as yf
from notifiers import get_notifier


class StockMonitor:
    def __init__(self, config_path='config.json'):
        self.config = self.load_config(config_path)
        self.notifier = get_notifier(self.config)
        self.previous_prices = {}
        self.market_cap_threshold = self.config['market_cap_threshold_bn'] * 1e9
        self.price_change_threshold = self.config['price_change_threshold_percent']

    def load_config(self, config_path):
        """Load configuration from JSON file"""
        try:
            with open(config_path, 'r') as f:
                return json.load(f)
        except FileNotFoundError:
            print(f"Error: Configuration file '{config_path}' not found")
            sys.exit(1)
        except json.JSONDecodeError as e:
            print(f"Error: Invalid JSON in configuration file: {e}")
            sys.exit(1)

    def get_stock_data(self, symbol):
        """Fetch stock data including market cap and price"""
        try:
            ticker = yf.Ticker(symbol)
            info = ticker.info

            # Get market cap
            market_cap = info.get('marketCap', 0)

            # Get current price and previous close
            current_price = info.get('currentPrice') or info.get('regularMarketPrice')
            previous_close = info.get('previousClose') or info.get('regularMarketPreviousClose')

            # Fallback: try to get from history if info fields are missing
            if current_price is None or previous_close is None:
                hist = ticker.history(period='2d')
                if not hist.empty and len(hist) >= 2:
                    previous_close = hist['Close'].iloc[-2]
                    current_price = hist['Close'].iloc[-1]
                elif not hist.empty:
                    current_price = hist['Close'].iloc[-1]
                    previous_close = current_price

            if current_price is None or previous_close is None or market_cap == 0:
                return None

            return {
                'symbol': symbol,
                'company_name': info.get('longName', symbol),
                'market_cap': market_cap,
                'market_cap_bn': market_cap / 1e9,
                'current_price': float(current_price),
                'previous_close': float(previous_close)
            }

        except Exception as e:
            print(f"Error fetching data for {symbol}: {e}")
            return None

    def check_price_change(self, stock_data):
        """Check if stock price has moved more than threshold"""
        current_price = stock_data['current_price']
        previous_close = stock_data['previous_close']

        if previous_close == 0:
            return None

        price_change_percent = ((current_price - previous_close) / previous_close) * 100

        return price_change_percent

    def should_alert(self, symbol, stock_data, price_change_percent):
        """Determine if we should send an alert"""
        # Check market cap threshold
        if stock_data['market_cap'] < self.market_cap_threshold:
            return False

        # Check price change threshold
        if abs(price_change_percent) < self.price_change_threshold:
            return False

        # Check if we've already alerted for this price level (avoid duplicate alerts)
        # Only alert if price has changed significantly from last alert
        if symbol in self.previous_prices:
            last_alerted_price = self.previous_prices[symbol]
            price_diff_from_last_alert = abs(
                (stock_data['current_price'] - last_alerted_price) / last_alerted_price * 100
            )
            if price_diff_from_last_alert < self.price_change_threshold / 2:
                return False  # Price hasn't moved enough since last alert

        return True

    def send_alert(self, stock_data, price_change_percent):
        """Send alert notification"""
        alert_data = {
            'symbol': stock_data['symbol'],
            'company_name': stock_data['company_name'],
            'market_cap_bn': stock_data['market_cap_bn'],
            'current_price': stock_data['current_price'],
            'previous_close': stock_data['previous_close'],
            'price_change_percent': price_change_percent
        }

        self.notifier.send(alert_data)

        # Update previous price to avoid duplicate alerts
        self.previous_prices[stock_data['symbol']] = stock_data['current_price']

    def check_stocks(self):
        """Check all configured stocks for price movements"""
        stocks_to_monitor = self.config.get('stocks_to_monitor', [])

        if not stocks_to_monitor:
            print("Warning: No stocks configured to monitor")
            return

        print(f"\n[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Checking {len(stocks_to_monitor)} stocks...")

        alerts_sent = 0

        for symbol in stocks_to_monitor:
            stock_data = self.get_stock_data(symbol)

            if stock_data is None:
                continue

            # Check market cap filter
            if stock_data['market_cap'] < self.market_cap_threshold:
                continue

            price_change_percent = self.check_price_change(stock_data)

            if price_change_percent is None:
                continue

            # Check if we should alert
            if self.should_alert(symbol, stock_data, price_change_percent):
                self.send_alert(stock_data, price_change_percent)
                alerts_sent += 1

            # Small delay to avoid rate limiting
            time.sleep(0.5)

        if alerts_sent == 0:
            print(f"✓ Check complete. No significant movements detected.")
        else:
            print(f"✓ Check complete. {alerts_sent} alert(s) sent.")

    def run_once(self):
        """Run a single check cycle"""
        print(f"Stock Monitor Starting - Single Check Mode")
        print(f"Market Cap Threshold: ${self.market_cap_threshold / 1e9:.0f}B")
        print(f"Price Change Threshold: {self.price_change_threshold}%")
        self.check_stocks()

    def run_continuous(self):
        """Run continuous monitoring with configured interval"""
        check_interval_minutes = self.config.get('check_interval_minutes', 5)
        check_interval_seconds = check_interval_minutes * 60

        print(f"Stock Monitor Starting - Continuous Mode")
        print(f"Market Cap Threshold: ${self.market_cap_threshold / 1e9:.0f}B")
        print(f"Price Change Threshold: {self.price_change_threshold}%")
        print(f"Check Interval: {check_interval_minutes} minutes")
        print(f"Press Ctrl+C to stop\n")

        try:
            while True:
                self.check_stocks()
                print(f"Sleeping for {check_interval_minutes} minutes...")
                time.sleep(check_interval_seconds)
        except KeyboardInterrupt:
            print("\n\nMonitoring stopped by user")


def main():
    """Main entry point"""
    import argparse

    parser = argparse.ArgumentParser(
        description='Monitor stocks for significant price movements'
    )
    parser.add_argument(
        '--config',
        default='config.json',
        help='Path to configuration file (default: config.json)'
    )
    parser.add_argument(
        '--once',
        action='store_true',
        help='Run a single check instead of continuous monitoring'
    )

    args = parser.parse_args()

    monitor = StockMonitor(args.config)

    if args.once:
        monitor.run_once()
    else:
        monitor.run_continuous()


if __name__ == '__main__':
    main()
