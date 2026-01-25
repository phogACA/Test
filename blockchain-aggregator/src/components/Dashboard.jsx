import { TrendingUp, Wallet, Coins, ArrowRightLeft } from 'lucide-react';
import { formatCurrency } from '../services/blockchainService';

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-notion-bg border border-notion-border rounded-lg p-4">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-notion-text-secondary">{title}</p>
        <p className="text-2xl font-semibold text-notion-text mt-1">{value}</p>
        {subtitle && (
          <p className="text-xs text-notion-text-secondary mt-1">{subtitle}</p>
        )}
      </div>
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon size={20} style={{ color }} />
      </div>
    </div>
  </div>
);

const ChainDistribution = ({ wallets }) => {
  const chainData = wallets.reduce((acc, wallet) => {
    const existing = acc.find(c => c.chain === wallet.chainName);
    if (existing) {
      existing.value += parseFloat(wallet.totalValue);
      existing.count += 1;
    } else {
      acc.push({
        chain: wallet.chainName,
        color: wallet.chainColor,
        icon: wallet.chainIcon,
        value: parseFloat(wallet.totalValue),
        count: 1,
      });
    }
    return acc;
  }, []);

  const totalValue = chainData.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="bg-notion-bg border border-notion-border rounded-lg p-4">
      <h3 className="text-sm font-medium text-notion-text mb-4">Chain Distribution</h3>

      {chainData.length === 0 ? (
        <p className="text-sm text-notion-text-secondary text-center py-4">
          No wallets added yet
        </p>
      ) : (
        <div className="space-y-3">
          {chainData.map((chain) => (
            <div key={chain.chain}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span>{chain.icon}</span>
                  <span className="text-sm text-notion-text">{chain.chain}</span>
                  <span className="text-xs text-notion-text-secondary">
                    ({chain.count} wallet{chain.count > 1 ? 's' : ''})
                  </span>
                </div>
                <span className="text-sm font-medium text-notion-text">
                  {formatCurrency(chain.value)}
                </span>
              </div>
              <div className="h-2 bg-notion-bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    backgroundColor: chain.color,
                    width: `${totalValue > 0 ? (chain.value / totalValue) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TopTokens = ({ wallets }) => {
  const allTokens = wallets.flatMap(w =>
    w.tokens.map(t => ({
      ...t,
      chain: w.chainName,
      chainIcon: w.chainIcon,
    }))
  );

  const aggregatedTokens = allTokens.reduce((acc, token) => {
    const key = `${token.symbol}-${token.chain}`;
    const existing = acc.find(t => t.key === key);
    if (existing) {
      existing.balance = (parseFloat(existing.balance) + parseFloat(token.balance)).toFixed(4);
      existing.value = (parseFloat(existing.value) + parseFloat(token.value)).toFixed(2);
    } else {
      acc.push({ ...token, key });
    }
    return acc;
  }, []);

  const sortedTokens = aggregatedTokens
    .sort((a, b) => parseFloat(b.value) - parseFloat(a.value))
    .slice(0, 5);

  return (
    <div className="bg-notion-bg border border-notion-border rounded-lg p-4">
      <h3 className="text-sm font-medium text-notion-text mb-4">Top Holdings</h3>

      {sortedTokens.length === 0 ? (
        <p className="text-sm text-notion-text-secondary text-center py-4">
          No tokens found
        </p>
      ) : (
        <div className="space-y-3">
          {sortedTokens.map((token, index) => (
            <div key={token.key} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs text-notion-text-secondary w-4">{index + 1}</span>
                <div>
                  <p className="text-sm font-medium text-notion-text">
                    {token.symbol}
                  </p>
                  <p className="text-xs text-notion-text-secondary">
                    {token.chainIcon} {token.chain}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-notion-text">
                  {formatCurrency(token.value)}
                </p>
                <p className="text-xs text-notion-text-secondary">
                  {token.balance} {token.symbol}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const RecentActivity = ({ wallets }) => {
  const allTransactions = wallets.flatMap(w =>
    w.transactions.slice(0, 3).map(t => ({
      ...t,
      chain: w.chainName,
      chainIcon: w.chainIcon,
      address: w.address,
    }))
  );

  const sortedTransactions = allTransactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const getTypeColor = (type) => {
    const colors = {
      Send: 'text-red-500',
      Receive: 'text-green-500',
      Swap: 'text-blue-500',
      Stake: 'text-purple-500',
      Unstake: 'text-orange-500',
      Claim: 'text-teal-500',
    };
    return colors[type] || 'text-notion-text';
  };

  return (
    <div className="bg-notion-bg border border-notion-border rounded-lg p-4">
      <h3 className="text-sm font-medium text-notion-text mb-4">Recent Activity</h3>

      {sortedTransactions.length === 0 ? (
        <p className="text-sm text-notion-text-secondary text-center py-4">
          No recent transactions
        </p>
      ) : (
        <div className="space-y-3">
          {sortedTransactions.map((tx, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${getTypeColor(tx.type)}`}>
                  {tx.type}
                </span>
                <div>
                  <p className="text-sm text-notion-text">
                    {tx.amount} {tx.symbol}
                  </p>
                  <p className="text-xs text-notion-text-secondary">
                    {tx.chainIcon} {tx.date}
                  </p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                tx.status === 'Confirmed'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {tx.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Dashboard = ({ wallets }) => {
  const totalValue = wallets.reduce((sum, w) => sum + parseFloat(w.totalValue), 0);
  const totalTokens = wallets.reduce((sum, w) => sum + w.tokens.length, 0);
  const totalTransactions = wallets.reduce((sum, w) => sum + w.transactions.length, 0);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Portfolio Value"
          value={formatCurrency(totalValue)}
          subtitle={`Across ${wallets.length} wallet(s)`}
          icon={TrendingUp}
          color="#2eaadc"
        />
        <StatCard
          title="Connected Wallets"
          value={wallets.length}
          subtitle="Multiple chains supported"
          icon={Wallet}
          color="#9945FF"
        />
        <StatCard
          title="Total Tokens"
          value={totalTokens}
          subtitle="Unique token holdings"
          icon={Coins}
          color="#F7931A"
        />
        <StatCard
          title="Transactions"
          value={totalTransactions}
          subtitle="Recent activity"
          icon={ArrowRightLeft}
          color="#627EEA"
        />
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChainDistribution wallets={wallets} />
        <TopTokens wallets={wallets} />
      </div>

      {/* Recent Activity */}
      <RecentActivity wallets={wallets} />
    </div>
  );
};

export default Dashboard;
