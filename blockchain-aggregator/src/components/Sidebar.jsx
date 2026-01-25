import { Wallet, LayoutDashboard, History, Image, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = ({ activeView, setActiveView, isCollapsed, setIsCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'wallets', label: 'Wallets', icon: Wallet },
    { id: 'transactions', label: 'Transactions', icon: History },
    { id: 'nfts', label: 'NFTs', icon: Image },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`bg-notion-bg-secondary border-r border-notion-border h-screen flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-notion-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-notion-accent rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">BA</span>
            </div>
            <span className="font-semibold text-notion-text">BlockAggr</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded hover:bg-notion-bg-hover text-notion-text-secondary"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md mb-1 transition-colors ${
                isActive
                  ? 'bg-notion-bg-hover text-notion-text font-medium'
                  : 'text-notion-text-secondary hover:bg-notion-bg-hover hover:text-notion-text'
              }`}
            >
              <Icon size={18} />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-notion-border">
          <p className="text-xs text-notion-text-secondary">
            Blockchain Data Aggregator
          </p>
          <p className="text-xs text-notion-text-secondary mt-1">
            v1.0.0
          </p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
