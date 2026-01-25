import { Download, RefreshCw, Search } from 'lucide-react';

const Header = ({ title, onExport, onRefresh, isLoading, searchQuery, setSearchQuery }) => {
  return (
    <header className="bg-notion-bg border-b border-notion-border px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-notion-text">{title}</h1>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-notion-text-secondary" size={16} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-notion-bg-secondary border border-notion-border rounded-md text-sm text-notion-text placeholder:text-notion-text-secondary focus:border-notion-accent w-64"
            />
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-3 py-2 text-sm text-notion-text-secondary hover:text-notion-text hover:bg-notion-bg-hover rounded-md transition-colors disabled:opacity-50"
          >
            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
            Refresh
          </button>

          {/* Export Button */}
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-notion-accent text-white rounded-md hover:bg-notion-accent-hover transition-colors"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
