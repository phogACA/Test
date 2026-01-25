import { SUPPORTED_CHAINS } from '../services/blockchainService';

const SettingsView = () => {
  return (
    <div className="max-w-2xl space-y-6">
      {/* About Section */}
      <div className="bg-notion-bg border border-notion-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-notion-text mb-4">About</h3>
        <p className="text-sm text-notion-text-secondary mb-4">
          Blockchain Data Aggregator is a tool that helps you track and manage
          your cryptocurrency holdings across multiple blockchains in one place.
        </p>
        <div className="bg-notion-bg-secondary rounded-lg p-4">
          <p className="text-xs text-notion-text-secondary">
            <strong>Note:</strong> This is a demo application using mock data.
            In a production environment, you would connect to actual blockchain
            APIs (like Etherscan, Solscan, etc.) to fetch real wallet data.
          </p>
        </div>
      </div>

      {/* Supported Chains */}
      <div className="bg-notion-bg border border-notion-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-notion-text mb-4">
          Supported Blockchains
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {SUPPORTED_CHAINS.map(chain => (
            <div
              key={chain.id}
              className="flex items-center gap-3 p-3 bg-notion-bg-secondary rounded-lg"
            >
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
                style={{ backgroundColor: chain.color }}
              >
                {chain.icon}
              </span>
              <div>
                <p className="text-sm font-medium text-notion-text">{chain.name}</p>
                <p className="text-xs text-notion-text-secondary">{chain.symbol}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-notion-bg border border-notion-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-notion-text mb-4">Features</h3>
        <ul className="space-y-3">
          {[
            'Track multiple wallets across different blockchains',
            'View token balances and transaction history',
            'Monitor NFT holdings',
            'Export data to Excel or CSV format',
            'Clean, Notion-like user interface',
            'Real-time data refresh',
          ].map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-notion-text">
              <span className="text-notion-accent">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Data Storage Notice */}
      <div className="bg-notion-bg border border-notion-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-notion-text mb-4">Data & Privacy</h3>
        <p className="text-sm text-notion-text-secondary">
          All wallet data is stored locally in your browser's session storage.
          No data is sent to external servers. Your wallet addresses are only
          used to fetch publicly available blockchain data.
        </p>
      </div>

      {/* Version Info */}
      <div className="bg-notion-bg border border-notion-border rounded-lg p-6">
        <h3 className="text-lg font-medium text-notion-text mb-4">Version Info</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-notion-text-secondary">Version</span>
            <span className="text-notion-text">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-notion-text-secondary">Build Date</span>
            <span className="text-notion-text">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-notion-text-secondary">Framework</span>
            <span className="text-notion-text">React + Vite</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
