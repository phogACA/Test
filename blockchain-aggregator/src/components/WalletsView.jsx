import { useState } from 'react';
import WalletCard from './WalletCard';
import WalletInput from './WalletInput';
import DataTable from './DataTable';
import { formatCurrency } from '../services/blockchainService';

const WalletsView = ({ wallets, onAddWallet, onRemoveWallet, isLoading, searchQuery }) => {
  const [selectedWallet, setSelectedWallet] = useState(null);

  const filteredWallets = wallets.filter(wallet =>
    wallet.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wallet.chainName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tokenColumns = [
    { key: 'symbol', label: 'Token' },
    { key: 'name', label: 'Name' },
    {
      key: 'balance',
      label: 'Balance',
      render: (value, row) => `${value} ${row.symbol}`,
    },
    {
      key: 'value',
      label: 'Value',
      render: (value) => formatCurrency(value),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Add Wallet Form */}
      <WalletInput onAddWallet={onAddWallet} isLoading={isLoading} />

      {/* Wallet Grid */}
      <div>
        <h3 className="text-sm font-medium text-notion-text mb-3">
          Your Wallets ({filteredWallets.length})
        </h3>

        {filteredWallets.length === 0 ? (
          <div className="bg-notion-bg border border-notion-border rounded-lg p-8 text-center">
            <p className="text-notion-text-secondary">
              {searchQuery
                ? 'No wallets match your search'
                : 'No wallets added yet. Add a wallet above to get started.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredWallets.map((wallet) => (
              <WalletCard
                key={`${wallet.address}-${wallet.chain}`}
                wallet={wallet}
                onRemove={onRemoveWallet}
                onClick={() =>
                  setSelectedWallet(
                    selectedWallet?.address === wallet.address &&
                    selectedWallet?.chain === wallet.chain
                      ? null
                      : wallet
                  )
                }
                isSelected={
                  selectedWallet?.address === wallet.address &&
                  selectedWallet?.chain === wallet.chain
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Selected Wallet Details */}
      {selectedWallet && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-notion-text">
            Token Holdings - {selectedWallet.chainIcon} {selectedWallet.chainName}
          </h3>
          <DataTable
            columns={tokenColumns}
            data={selectedWallet.tokens}
            emptyMessage="No tokens found in this wallet"
          />
        </div>
      )}
    </div>
  );
};

export default WalletsView;
