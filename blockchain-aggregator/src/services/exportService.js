import * as XLSX from 'xlsx';

// Export wallet data to Excel
export const exportToExcel = (wallets, filename = 'blockchain_data') => {
  const workbook = XLSX.utils.book_new();

  // Summary sheet
  const summaryData = wallets.map(wallet => ({
    'Wallet Address': wallet.address,
    'Blockchain': wallet.chainName,
    'Symbol': wallet.chainSymbol,
    'Total Value (USD)': `$${wallet.totalValue}`,
    'Number of Tokens': wallet.tokens.length,
    'Number of Transactions': wallet.transactions.length,
    'Number of NFTs': wallet.nfts.length,
    'Last Updated': new Date(wallet.lastUpdated).toLocaleString(),
  }));

  if (summaryData.length > 0) {
    const summarySheet = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');
  }

  // Tokens sheet
  const tokensData = [];
  wallets.forEach(wallet => {
    wallet.tokens.forEach(token => {
      tokensData.push({
        'Wallet Address': wallet.address,
        'Blockchain': wallet.chainName,
        'Token Symbol': token.symbol,
        'Token Name': token.name,
        'Balance': token.balance,
        'Value (USD)': `$${token.value}`,
      });
    });
  });

  if (tokensData.length > 0) {
    const tokensSheet = XLSX.utils.json_to_sheet(tokensData);
    XLSX.utils.book_append_sheet(workbook, tokensSheet, 'Tokens');
  }

  // Transactions sheet
  const txData = [];
  wallets.forEach(wallet => {
    wallet.transactions.forEach(tx => {
      txData.push({
        'Wallet Address': wallet.address,
        'Blockchain': wallet.chainName,
        'Transaction Hash': tx.hash,
        'Type': tx.type,
        'Amount': tx.amount,
        'Symbol': tx.symbol,
        'Date': tx.date,
        'Time': tx.time,
        'Status': tx.status,
        'Fee': tx.fee,
      });
    });
  });

  if (txData.length > 0) {
    const txSheet = XLSX.utils.json_to_sheet(txData);
    XLSX.utils.book_append_sheet(workbook, txSheet, 'Transactions');
  }

  // NFTs sheet
  const nftData = [];
  wallets.forEach(wallet => {
    wallet.nfts.forEach(nft => {
      nftData.push({
        'Wallet Address': wallet.address,
        'Blockchain': wallet.chainName,
        'Collection': nft.collection,
        'Token ID': nft.tokenId,
        'Estimated Value (ETH)': nft.estimatedValue,
      });
    });
  });

  if (nftData.length > 0) {
    const nftSheet = XLSX.utils.json_to_sheet(nftData);
    XLSX.utils.book_append_sheet(workbook, nftSheet, 'NFTs');
  }

  // Generate and download file
  const timestamp = new Date().toISOString().split('T')[0];
  XLSX.writeFile(workbook, `${filename}_${timestamp}.xlsx`);
};

// Export to CSV (single sheet format)
export const exportToCSV = (wallets, type = 'summary') => {
  let data = [];
  let filename = 'blockchain_data';

  switch (type) {
    case 'summary':
      data = wallets.map(wallet => ({
        'Wallet Address': wallet.address,
        'Blockchain': wallet.chainName,
        'Total Value (USD)': wallet.totalValue,
        'Tokens': wallet.tokens.length,
        'Transactions': wallet.transactions.length,
      }));
      filename = 'wallet_summary';
      break;

    case 'tokens':
      wallets.forEach(wallet => {
        wallet.tokens.forEach(token => {
          data.push({
            'Wallet': wallet.address,
            'Chain': wallet.chainName,
            'Token': token.symbol,
            'Balance': token.balance,
            'Value': token.value,
          });
        });
      });
      filename = 'tokens';
      break;

    case 'transactions':
      wallets.forEach(wallet => {
        wallet.transactions.forEach(tx => {
          data.push({
            'Wallet': wallet.address,
            'Chain': wallet.chainName,
            'Hash': tx.hash,
            'Type': tx.type,
            'Amount': tx.amount,
            'Date': tx.date,
          });
        });
      });
      filename = 'transactions';
      break;
  }

  if (data.length === 0) return;

  const worksheet = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};
