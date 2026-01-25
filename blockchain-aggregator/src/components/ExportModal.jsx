import { X, FileSpreadsheet, FileText } from 'lucide-react';
import { exportToExcel, exportToCSV } from '../services/exportService';

const ExportModal = ({ isOpen, onClose, wallets }) => {
  if (!isOpen) return null;

  const handleExportExcel = () => {
    exportToExcel(wallets);
    onClose();
  };

  const handleExportCSV = (type) => {
    exportToCSV(wallets, type);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-notion-bg rounded-lg shadow-xl w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-notion-border">
          <h2 className="text-lg font-semibold text-notion-text">Export Data</h2>
          <button
            onClick={onClose}
            className="text-notion-text-secondary hover:text-notion-text p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <p className="text-sm text-notion-text-secondary mb-4">
            Choose your preferred export format. Excel includes all data in multiple sheets.
          </p>

          {/* Excel Export */}
          <button
            onClick={handleExportExcel}
            className="w-full flex items-center gap-3 p-4 border border-notion-border rounded-lg hover:bg-notion-bg-hover transition-colors text-left"
          >
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="text-green-600" size={20} />
            </div>
            <div>
              <p className="font-medium text-notion-text">Export to Excel</p>
              <p className="text-xs text-notion-text-secondary">
                Includes Summary, Tokens, Transactions, and NFTs sheets
              </p>
            </div>
          </button>

          {/* CSV Exports */}
          <div className="border border-notion-border rounded-lg overflow-hidden">
            <div className="p-3 bg-notion-bg-secondary border-b border-notion-border">
              <div className="flex items-center gap-2">
                <FileText className="text-notion-text-secondary" size={16} />
                <p className="text-sm font-medium text-notion-text">Export to CSV</p>
              </div>
            </div>
            <div className="divide-y divide-notion-border">
              <button
                onClick={() => handleExportCSV('summary')}
                className="w-full p-3 text-left hover:bg-notion-bg-hover transition-colors"
              >
                <p className="text-sm text-notion-text">Wallet Summary</p>
                <p className="text-xs text-notion-text-secondary">Overview of all wallets</p>
              </button>
              <button
                onClick={() => handleExportCSV('tokens')}
                className="w-full p-3 text-left hover:bg-notion-bg-hover transition-colors"
              >
                <p className="text-sm text-notion-text">All Tokens</p>
                <p className="text-xs text-notion-text-secondary">Token holdings across all wallets</p>
              </button>
              <button
                onClick={() => handleExportCSV('transactions')}
                className="w-full p-3 text-left hover:bg-notion-bg-hover transition-colors"
              >
                <p className="text-sm text-notion-text">All Transactions</p>
                <p className="text-xs text-notion-text-secondary">Transaction history for all wallets</p>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-notion-border bg-notion-bg-secondary rounded-b-lg">
          <p className="text-xs text-notion-text-secondary text-center">
            {wallets.length} wallet(s) will be exported
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
