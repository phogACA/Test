import { formatAddress } from '../services/blockchainService';

const NFTCard = ({ nft, wallet }) => (
  <div className="bg-notion-bg border border-notion-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
    <div className="aspect-square bg-notion-bg-secondary flex items-center justify-center">
      <div className="text-4xl">{wallet.chainIcon}</div>
    </div>
    <div className="p-3">
      <p className="text-sm font-medium text-notion-text truncate">
        {nft.collection}
      </p>
      <p className="text-xs text-notion-text-secondary">
        #{nft.tokenId}
      </p>
      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-notion-text-secondary">
          {wallet.chainIcon} {wallet.chainName}
        </p>
        <p className="text-xs font-medium text-notion-text">
          ~{nft.estimatedValue} ETH
        </p>
      </div>
      <p className="text-xs text-notion-text-secondary mt-1 truncate">
        {formatAddress(wallet.address)}
      </p>
    </div>
  </div>
);

const NFTsView = ({ wallets, searchQuery }) => {
  const allNFTs = wallets.flatMap(wallet =>
    wallet.nfts.map(nft => ({
      ...nft,
      wallet,
    }))
  );

  const filteredNFTs = allNFTs.filter(({ nft, wallet }) =>
    nft.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wallet.chainName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    wallet.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group NFTs by collection
  const groupedByCollection = filteredNFTs.reduce((acc, { nft, wallet }) => {
    const collection = nft.collection;
    if (!acc[collection]) {
      acc[collection] = [];
    }
    acc[collection].push({ nft, wallet });
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-notion-text-secondary">
          {filteredNFTs.length} NFT(s) found across {Object.keys(groupedByCollection).length} collection(s)
        </p>
      </div>

      {filteredNFTs.length === 0 ? (
        <div className="bg-notion-bg border border-notion-border rounded-lg p-8 text-center">
          <p className="text-notion-text-secondary">
            {searchQuery
              ? 'No NFTs match your search'
              : 'No NFTs found. Add wallets with NFTs to see them here.'}
          </p>
        </div>
      ) : (
        Object.entries(groupedByCollection).map(([collection, items]) => (
          <div key={collection}>
            <h3 className="text-sm font-medium text-notion-text mb-3">
              {collection} ({items.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {items.map(({ nft, wallet }, index) => (
                <NFTCard
                  key={`${wallet.address}-${nft.tokenId}-${index}`}
                  nft={nft}
                  wallet={wallet}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default NFTsView;
