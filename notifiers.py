"""
Notification handlers for stock alerts
"""
import json
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
import requests


class NotificationHandler:
    """Base class for notification handlers"""

    def send(self, alert_data):
        raise NotImplementedError


class ConsoleNotifier(NotificationHandler):
    """Print alerts to console"""

    def send(self, alert_data):
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print(f"\n{'='*60}")
        print(f"🚨 STOCK ALERT - {timestamp}")
        print(f"{'='*60}")
        print(f"Symbol: {alert_data['symbol']}")
        print(f"Company: {alert_data['company_name']}")
        print(f"Market Cap: ${alert_data['market_cap_bn']:.2f}B")
        print(f"Previous Close: ${alert_data['previous_close']:.2f}")
        print(f"Current Price: ${alert_data['current_price']:.2f}")
        print(f"Change: {alert_data['price_change_percent']:+.2f}%")
        print(f"{'='*60}\n")


class EmailNotifier(NotificationHandler):
    """Send alerts via email"""

    def __init__(self, smtp_server, smtp_port, sender_email, sender_password, recipient_email):
        self.smtp_server = smtp_server
        self.smtp_port = smtp_port
        self.sender_email = sender_email
        self.sender_password = sender_password
        self.recipient_email = recipient_email

    def send(self, alert_data):
        subject = f"Stock Alert: {alert_data['symbol']} moved {alert_data['price_change_percent']:+.2f}%"

        body = f"""
        Stock Alert Notification

        Symbol: {alert_data['symbol']}
        Company: {alert_data['company_name']}
        Market Cap: ${alert_data['market_cap_bn']:.2f}B

        Previous Close: ${alert_data['previous_close']:.2f}
        Current Price: ${alert_data['current_price']:.2f}
        Price Change: {alert_data['price_change_percent']:+.2f}%

        Timestamp: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}
        """

        try:
            msg = MIMEMultipart()
            msg['From'] = self.sender_email
            msg['To'] = self.recipient_email
            msg['Subject'] = subject
            msg.attach(MIMEText(body, 'plain'))

            server = smtplib.SMTP(self.smtp_server, self.smtp_port)
            server.starttls()
            server.login(self.sender_email, self.sender_password)
            server.send_message(msg)
            server.quit()

            print(f"✓ Email notification sent for {alert_data['symbol']}")
        except Exception as e:
            print(f"✗ Failed to send email: {e}")


class WebhookNotifier(NotificationHandler):
    """Send alerts to a webhook"""

    def __init__(self, webhook_url):
        self.webhook_url = webhook_url

    def send(self, alert_data):
        try:
            payload = {
                "alert_type": "stock_price_movement",
                "timestamp": datetime.now().isoformat(),
                "data": alert_data
            }

            response = requests.post(
                self.webhook_url,
                json=payload,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )

            if response.status_code == 200:
                print(f"✓ Webhook notification sent for {alert_data['symbol']}")
            else:
                print(f"✗ Webhook returned status {response.status_code}")
        except Exception as e:
            print(f"✗ Failed to send webhook: {e}")


def get_notifier(config):
    """Factory function to create appropriate notifier based on config"""
    notification_type = config.get('notification', {}).get('type', 'console')

    if notification_type == 'email':
        email_config = config['notification']['email']
        return EmailNotifier(
            email_config['smtp_server'],
            email_config['smtp_port'],
            email_config['sender_email'],
            email_config['sender_password'],
            email_config['recipient_email']
        )
    elif notification_type == 'webhook':
        webhook_url = config['notification'].get('webhook_url')
        if webhook_url:
            return WebhookNotifier(webhook_url)

    # Default to console
    return ConsoleNotifier()
