import { useState, useCallback } from 'react';
import './index.css';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import WalletsView from './components/WalletsView';
import TransactionsView from './components/TransactionsView';
import NFTsView from './components/NFTsView';
import SettingsView from './components/SettingsView';
import ExportModal from './components/ExportModal';
import { fetchWalletData } from './services/blockchainService';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [wallets, setWallets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [error, setError] = useState(null);

  const handleAddWallet = useCallback(async (address, chainId) => {
    // Check if wallet already exists for this chain
    const exists = wallets.some(
      w => w.address.toLowerCase() === address.toLowerCase() && w.chain === chainId
    );

    if (exists) {
      setError('This wallet is already added for this chain');
      setTimeout(() => setError(null), 3000);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const walletData = await fetchWalletData(address, chainId);
      setWallets(prev => [...prev, walletData]);
    } catch (err) {
      setError(err.message || 'Failed to fetch wallet data');
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  }, [wallets]);

  const handleRemoveWallet = useCallback((address, chainId) => {
    setWallets(prev =>
      prev.filter(w => !(w.address === address && w.chain === chainId))
    );
  }, []);

  const handleRefresh = useCallback(async () => {
    if (wallets.length === 0) return;

    setIsLoading(true);
    try {
      const refreshedWallets = await Promise.all(
        wallets.map(w => fetchWalletData(w.address, w.chain))
      );
      setWallets(refreshedWallets);
    } catch (err) {
      setError('Failed to refresh wallet data');
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  }, [wallets]);

  const viewTitles = {
    dashboard: 'Dashboard',
    wallets: 'Wallets',
    transactions: 'Transactions',
    nfts: 'NFTs',
    settings: 'Settings',
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard wallets={wallets} />;
      case 'wallets':
        return (
          <WalletsView
            wallets={wallets}
            onAddWallet={handleAddWallet}
            onRemoveWallet={handleRemoveWallet}
            isLoading={isLoading}
            searchQuery={searchQuery}
          />
        );
      case 'transactions':
        return <TransactionsView wallets={wallets} searchQuery={searchQuery} />;
      case 'nfts':
        return <NFTsView wallets={wallets} searchQuery={searchQuery} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard wallets={wallets} />;
    }
  };

  return (
    <div className="flex h-screen bg-notion-bg-secondary">
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          title={viewTitles[activeView]}
          onExport={() => setShowExportModal(true)}
          onRefresh={handleRefresh}
          isLoading={isLoading}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border-b border-red-200 px-6 py-3">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {renderView()}
        </main>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        wallets={wallets}
      />
    </div>
  );
}

export default App;
