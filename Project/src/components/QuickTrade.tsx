import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface QuickTradeProps {
  selectedSymbol?: string;
}

export const QuickTrade: React.FC<QuickTradeProps> = ({ selectedSymbol = 'BTCUSDT' }) => {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState('');

  const handleTrade = () => {
    if (!amount) return;
    
    // Simulate trade execution
    alert(`${tradeType.toUpperCase()} order for ${selectedSymbol} - $${amount} executed successfully!`);
    setAmount('');
    setLimitPrice('');
  };

  return (
    <div className="bg-gray-900 p-4 sm:p-6 rounded-lg border border-blue-500/20 glow-card">
      <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">Quick Trade - {selectedSymbol}</h3>
      
      <div className="flex mb-4">
        <button
          onClick={() => setTradeType('buy')}
          className={`flex-1 py-2 px-2 sm:px-4 rounded-l-lg font-medium transition-all duration-200 text-sm sm:text-base ${
            tradeType === 'buy'
              ? 'bg-green-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          <TrendingUp size={14} className="inline mr-1 sm:mr-2" />
          BUY
        </button>
        <button
          onClick={() => setTradeType('sell')}
          className={`flex-1 py-2 px-2 sm:px-4 rounded-r-lg font-medium transition-all duration-200 text-sm sm:text-base ${
            tradeType === 'sell'
              ? 'bg-red-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          <TrendingDown size={14} className="inline mr-1 sm:mr-2" />
          SELL
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Order Type</label>
          <select
            value={orderType}
            onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="market">Market Order</option>
            <option value="limit">Limit Order</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            placeholder="Enter amount"
          />
        </div>

        {orderType === 'limit' && (
          <div>
            <label className="block text-sm text-gray-400 mb-2">Limit Price ($)</label>
            <input
              type="number"
              value={limitPrice}
              onChange={(e) => setLimitPrice(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              placeholder="Enter limit price"
            />
          </div>
        )}

        <button
          onClick={handleTrade}
          disabled={!amount || (orderType === 'limit' && !limitPrice)}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
            tradeType === 'buy'
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {tradeType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
        </button>
      </div>
    </div>
  );
};