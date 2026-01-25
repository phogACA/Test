// Blockchain configurations
export const SUPPORTED_CHAINS = [
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', color: '#627EEA', icon: '⟠' },
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', color: '#F7931A', icon: '₿' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', color: '#9945FF', icon: '◎' },
  { id: 'polygon', name: 'Polygon', symbol: 'MATIC', color: '#8247E5', icon: '⬡' },
  { id: 'avalanche', name: 'Avalanche', symbol: 'AVAX', color: '#E84142', icon: '🔺' },
  { id: 'arbitrum', name: 'Arbitrum', symbol: 'ARB', color: '#28A0F0', icon: '🔵' },
  { id: 'optimism', name: 'Optimism', symbol: 'OP', color: '#FF0420', icon: '🔴' },
  { id: 'bnb', name: 'BNB Chain', symbol: 'BNB', color: '#F3BA2F', icon: '🟡' },
];

// Generate mock wallet data
const generateMockTokens = (chain) => {
  const tokens = {
    ethereum: [
      { symbol: 'ETH', name: 'Ethereum', balance: (Math.random() * 10).toFixed(4), value: (Math.random() * 20000).toFixed(2) },
      { symbol: 'USDT', name: 'Tether', balance: (Math.random() * 5000).toFixed(2), value: (Math.random() * 5000).toFixed(2) },
      { symbol: 'USDC', name: 'USD Coin', balance: (Math.random() * 3000).toFixed(2), value: (Math.random() * 3000).toFixed(2) },
      { symbol: 'LINK', name: 'Chainlink', balance: (Math.random() * 100).toFixed(2), value: (Math.random() * 1500).toFixed(2) },
    ],
    bitcoin: [
      { symbol: 'BTC', name: 'Bitcoin', balance: (Math.random() * 2).toFixed(6), value: (Math.random() * 80000).toFixed(2) },
    ],
    solana: [
      { symbol: 'SOL', name: 'Solana', balance: (Math.random() * 50).toFixed(4), value: (Math.random() * 5000).toFixed(2) },
      { symbol: 'RAY', name: 'Raydium', balance: (Math.random() * 200).toFixed(2), value: (Math.random() * 400).toFixed(2) },
      { symbol: 'SRM', name: 'Serum', balance: (Math.random() * 500).toFixed(2), value: (Math.random() * 250).toFixed(2) },
    ],
    polygon: [
      { symbol: 'MATIC', name: 'Polygon', balance: (Math.random() * 1000).toFixed(2), value: (Math.random() * 800).toFixed(2) },
      { symbol: 'QUICK', name: 'QuickSwap', balance: (Math.random() * 10).toFixed(4), value: (Math.random() * 500).toFixed(2) },
    ],
    avalanche: [
      { symbol: 'AVAX', name: 'Avalanche', balance: (Math.random() * 100).toFixed(4), value: (Math.random() * 3500).toFixed(2) },
      { symbol: 'JOE', name: 'TraderJoe', balance: (Math.random() * 500).toFixed(2), value: (Math.random() * 200).toFixed(2) },
    ],
    arbitrum: [
      { symbol: 'ARB', name: 'Arbitrum', balance: (Math.random() * 500).toFixed(2), value: (Math.random() * 500).toFixed(2) },
      { symbol: 'GMX', name: 'GMX', balance: (Math.random() * 10).toFixed(4), value: (Math.random() * 500).toFixed(2) },
    ],
    optimism: [
      { symbol: 'OP', name: 'Optimism', balance: (Math.random() * 300).toFixed(2), value: (Math.random() * 600).toFixed(2) },
      { symbol: 'VELO', name: 'Velodrome', balance: (Math.random() * 1000).toFixed(2), value: (Math.random() * 100).toFixed(2) },
    ],
    bnb: [
      { symbol: 'BNB', name: 'BNB', balance: (Math.random() * 20).toFixed(4), value: (Math.random() * 6000).toFixed(2) },
      { symbol: 'CAKE', name: 'PancakeSwap', balance: (Math.random() * 100).toFixed(2), value: (Math.random() * 300).toFixed(2) },
    ],
  };
  return tokens[chain] || [];
};

const generateMockTransactions = (chain, address) => {
  const txTypes = ['Send', 'Receive', 'Swap', 'Stake', 'Unstake', 'Claim'];
  const transactions = [];
  const numTx = Math.floor(Math.random() * 10) + 5;

  for (let i = 0; i < numTx; i++) {
    const type = txTypes[Math.floor(Math.random() * txTypes.length)];
    const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
    transactions.push({
      hash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 10)}`,
      type,
      amount: (Math.random() * 100).toFixed(4),
      symbol: SUPPORTED_CHAINS.find(c => c.id === chain)?.symbol || 'TOKEN',
      date: date.toISOString().split('T')[0],
      time: date.toTimeString().split(' ')[0],
      status: Math.random() > 0.1 ? 'Confirmed' : 'Pending',
      fee: (Math.random() * 0.01).toFixed(6),
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

const generateMockNFTs = (chain) => {
  if (!['ethereum', 'solana', 'polygon'].includes(chain)) return [];

  const collections = ['CryptoPunks', 'BAYC', 'Azuki', 'Doodles', 'Cool Cats', 'World of Women'];
  const nfts = [];
  const numNFTs = Math.floor(Math.random() * 5);

  for (let i = 0; i < numNFTs; i++) {
    nfts.push({
      collection: collections[Math.floor(Math.random() * collections.length)],
      tokenId: Math.floor(Math.random() * 10000),
      estimatedValue: (Math.random() * 10).toFixed(2),
      image: `https://picsum.photos/seed/${Math.random()}/100/100`,
    });
  }

  return nfts;
};

// Simulate API call delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch wallet data (mock implementation)
export const fetchWalletData = async (address, chainId) => {
  // Simulate network delay
  await delay(500 + Math.random() * 1000);

  // Validate address format (basic validation)
  if (!address || address.length < 10) {
    throw new Error('Invalid wallet address');
  }

  const chain = SUPPORTED_CHAINS.find(c => c.id === chainId);
  if (!chain) {
    throw new Error('Unsupported blockchain');
  }

  const tokens = generateMockTokens(chainId);
  const transactions = generateMockTransactions(chainId, address);
  const nfts = generateMockNFTs(chainId);

  const totalValue = tokens.reduce((sum, token) => sum + parseFloat(token.value), 0);

  return {
    address,
    chain: chainId,
    chainName: chain.name,
    chainSymbol: chain.symbol,
    chainColor: chain.color,
    chainIcon: chain.icon,
    totalValue: totalValue.toFixed(2),
    tokens,
    transactions,
    nfts,
    lastUpdated: new Date().toISOString(),
  };
};

// Format address for display
export const formatAddress = (address) => {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// Format currency
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};
