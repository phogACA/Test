import { Trash2, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { formatAddress, formatCurrency } from '../services/blockchainService';

const WalletCard = ({ wallet, onRemove, onClick, isSelected }) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(wallet.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={onClick}
      className={`bg-notion-bg border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-notion-accent shadow-md' : 'border-notion-border'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
            style={{ backgroundColor: wallet.chainColor }}
          >
            {wallet.chainIcon}
          </span>
          <div>
            <p className="text-sm font-medium text-notion-text">{wallet.chainName}</p>
            <div className="flex items-center gap-1">
              <p className="text-xs text-notion-text-secondary font-mono">
                {formatAddress(wallet.address)}
              </p>
              <button
                onClick={copyAddress}
                className="text-notion-text-secondary hover:text-notion-text"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(wallet.address, wallet.chain);
          }}
          className="text-notion-text-secondary hover:text-red-500 p-1"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Value */}
      <div className="mb-3">
        <p className="text-2xl font-semibold text-notion-text">
          {formatCurrency(wallet.totalValue)}
        </p>
        <p className="text-xs text-notion-text-secondary">Total Value</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-notion-bg-secondary rounded p-2">
          <p className="text-sm font-medium text-notion-text">{wallet.tokens.length}</p>
          <p className="text-xs text-notion-text-secondary">Tokens</p>
        </div>
        <div className="bg-notion-bg-secondary rounded p-2">
          <p className="text-sm font-medium text-notion-text">{wallet.transactions.length}</p>
          <p className="text-xs text-notion-text-secondary">Txns</p>
        </div>
        <div className="bg-notion-bg-secondary rounded p-2">
          <p className="text-sm font-medium text-notion-text">{wallet.nfts.length}</p>
          <p className="text-xs text-notion-text-secondary">NFTs</p>
        </div>
      </div>

      {/* Last Updated */}
      <p className="text-xs text-notion-text-secondary mt-3 text-right">
        Updated: {new Date(wallet.lastUpdated).toLocaleTimeString()}
      </p>
    </div>
  );
};

export default WalletCard;
