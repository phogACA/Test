import DataTable from './DataTable';
import { formatAddress } from '../services/blockchainService';

const TransactionsView = ({ wallets, searchQuery }) => {
  const allTransactions = wallets.flatMap(wallet =>
    wallet.transactions.map(tx => ({
      ...tx,
      walletAddress: wallet.address,
      chain: wallet.chainName,
      chainIcon: wallet.chainIcon,
      chainColor: wallet.chainColor,
    }))
  );

  const filteredTransactions = allTransactions.filter(tx =>
    tx.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.chain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.walletAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const getTypeStyles = (type) => {
    const styles = {
      Send: 'bg-red-100 text-red-700',
      Receive: 'bg-green-100 text-green-700',
      Swap: 'bg-blue-100 text-blue-700',
      Stake: 'bg-purple-100 text-purple-700',
      Unstake: 'bg-orange-100 text-orange-700',
      Claim: 'bg-teal-100 text-teal-700',
    };
    return styles[type] || 'bg-gray-100 text-gray-700';
  };

  const columns = [
    {
      key: 'chain',
      label: 'Chain',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: row.chainColor }}
          />
          <span>{row.chainIcon} {value}</span>
        </div>
      ),
    },
    {
      key: 'walletAddress',
      label: 'Wallet',
      render: (value) => (
        <span className="font-mono text-xs">{formatAddress(value)}</span>
      ),
    },
    {
      key: 'hash',
      label: 'Transaction Hash',
      render: (value) => (
        <span className="font-mono text-xs">{value}</span>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeStyles(value)}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value, row) => `${value} ${row.symbol}`,
    },
    {
      key: 'date',
      label: 'Date',
      render: (value, row) => (
        <div>
          <p className="text-sm">{value}</p>
          <p className="text-xs text-notion-text-secondary">{row.time}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs ${
          value === 'Confirmed'
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'fee',
      label: 'Fee',
      render: (value, row) => `${value} ${row.symbol}`,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-notion-text-secondary">
          {sortedTransactions.length} transaction(s) found
        </p>
      </div>

      <DataTable
        columns={columns}
        data={sortedTransactions}
        emptyMessage={
          searchQuery
            ? 'No transactions match your search'
            : 'No transactions found. Add wallets to see their transaction history.'
        }
      />
    </div>
  );
};

export default TransactionsView;
