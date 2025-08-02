import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, Star } from 'lucide-react';
import { tradingViewService, MarketData } from '../services/tradingViewService';


export const Markets: React.FC = () => {
  const [marketData, setMarketData] = useState<(MarketData & { isFavorite: boolean })[]>([]);
  const [marketFilter, setMarketFilter] = useState<'all' | 'crypto' | 'stocks' | 'forex'>('all');

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'volume' | 'changePercent'>('price');

  useEffect(() => {
    // Load initial market data
    const loadMarketData = () => {
      try {
        let data: MarketData[] = [];
        
        if (marketFilter === 'all') {
          data = tradingViewService.getAllMarketData();
        } else {
          data = tradingViewService.getMarketDataByType(marketFilter);
        }
        
        const dataWithFavorites = data.map(item => ({
          ...item,
          isFavorite: ['BTCUSDT', 'ETHUSDT', 'AAPL', 'GOOGL'].includes(item.symbol)
        }));
        
        setMarketData(dataWithFavorites);
      } catch (error) {
        console.error('Error loading market data:', error);
        setMarketData([]);
      }
    };
    
    loadMarketData();
    
    // Update market data periodically
    const interval = setInterval(() => {
      loadMarketData();
    }, 5000);

    return () => clearInterval(interval);
  }, [marketFilter]);

  const filteredData = marketData
    .filter(asset => 
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price') return b.price - a.price;
      if (sortBy === 'volume') return b.volume - a.volume;
      if (sortBy === 'changePercent') return b.changePercent - a.changePercent;
      return 0;
    });

  const toggleFavorite = (symbol: string) => {
    setMarketData(prev => prev.map(asset => 
      asset.symbol === symbol ? { ...asset, isFavorite: !asset.isFavorite } : asset
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Markets</h2>
        <p className="text-gray-400">Real-time cryptocurrency market data</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        
        <select
          value={marketFilter}
          onChange={(e) => setMarketFilter(e.target.value as 'all' | 'crypto' | 'stocks' | 'forex')}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Markets</option>
          <option value="crypto">Cryptocurrency</option>
          <option value="stocks">Stocks</option>
          <option value="forex">Forex</option>
        </select>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'price' | 'volume' | 'changePercent')}
          className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="price">Price</option>
          <option value="volume">Volume</option>
          <option value="changePercent">Price Change</option>
        </select>
      </div>

      {/* Market Data Table */}
      <div className="bg-gray-900 rounded-lg border border-blue-500/20 glow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400">Rank</th>
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400">Asset</th>
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400 hidden sm:table-cell">Type</th>
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400">Price</th>
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400">Change</th>
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400 hidden md:table-cell">Volume</th>
                {marketFilter === 'crypto' && (
                  <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400 hidden lg:table-cell">Market Cap</th>
                )}
                <th className="text-left py-2 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((asset, index) => (
                <tr key={asset.symbol} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    <button
                      onClick={() => toggleFavorite(asset.symbol)}
                      className="mr-1 sm:mr-2 text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <Star size={14} fill={asset.isFavorite ? '#fbbf24' : 'none'} className="sm:w-4 sm:h-4" />
                    </button>
                    <span className="text-gray-400 text-sm">{index + 1}</span>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
                        asset.type === 'crypto' ? 'bg-orange-600' :
                        asset.type === 'stock' ? 'bg-blue-600' : 'bg-green-600'
                      }`}>
                        <span className="text-xs font-bold text-white">{asset.symbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-medium text-white">{asset.symbol}</p>
                        <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">{asset.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4 hidden sm:table-cell">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      asset.type === 'crypto' ? 'bg-orange-500/20 text-orange-400' :
                      asset.type === 'stock' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                    }`}>
                      {asset.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4 text-white font-medium text-sm">
                    ${asset.price.toLocaleString('en-US', { 
                      minimumFractionDigits: asset.type === 'forex' ? 4 : 2, 
                      maximumFractionDigits: asset.type === 'forex' ? 4 : 2 
                    })}
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    <div className="flex items-center">
                      {asset.changePercent > 0 ? (
                        <TrendingUp size={12} className="text-green-400 mr-1 sm:w-4 sm:h-4" />
                      ) : (
                        <TrendingDown size={12} className="text-red-400 mr-1 sm:w-4 sm:h-4" />
                      )}
                      <span className={`text-xs sm:text-sm ${asset.changePercent > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {asset.changePercent > 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-300 text-sm hidden md:table-cell">
                    ${(asset.volume / 1000000).toFixed(0)}M
                  </td>
                  {marketFilter === 'crypto' && asset.marketCap && (
                    <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-300 text-sm hidden lg:table-cell">
                      ${(asset.marketCap / 1000000000).toFixed(1)}B
                    </td>
                  )}
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors">
                      Trade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};