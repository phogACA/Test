import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { SUPPORTED_CHAINS } from '../services/blockchainService';

const WalletInput = ({ onAddWallet, isLoading }) => {
  const [address, setAddress] = useState('');
  const [selectedChains, setSelectedChains] = useState(['ethereum']);
  const [showChainDropdown, setShowChainDropdown] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim() || selectedChains.length === 0) return;

    selectedChains.forEach(chainId => {
      onAddWallet(address.trim(), chainId);
    });

    setAddress('');
  };

  const toggleChain = (chainId) => {
    setSelectedChains(prev =>
      prev.includes(chainId)
        ? prev.filter(id => id !== chainId)
        : [...prev, chainId]
    );
  };

  const removeChain = (chainId) => {
    setSelectedChains(prev => prev.filter(id => id !== chainId));
  };

  return (
    <div className="bg-notion-bg border border-notion-border rounded-lg p-4 mb-6">
      <h3 className="text-sm font-medium text-notion-text mb-3">Add Wallet</h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Wallet Address Input */}
        <div>
          <label className="block text-xs text-notion-text-secondary mb-1">
            Wallet Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter wallet address (e.g., 0x...)"
            className="w-full px-3 py-2 bg-notion-bg-secondary border border-notion-border rounded-md text-sm text-notion-text placeholder:text-notion-text-secondary focus:border-notion-accent"
            disabled={isLoading}
          />
        </div>

        {/* Chain Selection */}
        <div>
          <label className="block text-xs text-notion-text-secondary mb-1">
            Blockchain(s)
          </label>

          {/* Selected Chains */}
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedChains.map(chainId => {
              const chain = SUPPORTED_CHAINS.find(c => c.id === chainId);
              return (
                <span
                  key={chainId}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-notion-bg-secondary rounded text-xs text-notion-text"
                  style={{ borderLeft: `3px solid ${chain?.color}` }}
                >
                  <span>{chain?.icon}</span>
                  <span>{chain?.name}</span>
                  <button
                    type="button"
                    onClick={() => removeChain(chainId)}
                    className="ml-1 text-notion-text-secondary hover:text-notion-text"
                  >
                    <X size={12} />
                  </button>
                </span>
              );
            })}
          </div>

          {/* Chain Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowChainDropdown(!showChainDropdown)}
              className="w-full px-3 py-2 bg-notion-bg-secondary border border-notion-border rounded-md text-sm text-left text-notion-text-secondary hover:border-notion-accent flex items-center justify-between"
            >
              <span>Select blockchains...</span>
              <Plus size={16} />
            </button>

            {showChainDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-notion-bg border border-notion-border rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
                {SUPPORTED_CHAINS.map(chain => (
                  <button
                    key={chain.id}
                    type="button"
                    onClick={() => toggleChain(chain.id)}
                    className={`w-full px-3 py-2 text-sm text-left flex items-center gap-2 hover:bg-notion-bg-hover ${
                      selectedChains.includes(chain.id) ? 'bg-notion-bg-hover' : ''
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chain.color }}
                    />
                    <span className="text-notion-text">{chain.icon} {chain.name}</span>
                    <span className="text-notion-text-secondary ml-auto">{chain.symbol}</span>
                    {selectedChains.includes(chain.id) && (
                      <span className="text-notion-accent">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!address.trim() || selectedChains.length === 0 || isLoading}
          className="w-full px-4 py-2 bg-notion-accent text-white rounded-md text-sm font-medium hover:bg-notion-accent-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="animate-spin">⟳</span>
              Loading...
            </>
          ) : (
            <>
              <Plus size={16} />
              Add Wallet
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default WalletInput;
