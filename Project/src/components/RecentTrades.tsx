import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Trade {
  id: string;
  pair: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  time: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export const RecentTrades: React.FC = () => {
  const [trades, setTrades] = useState<Trade[]>([
    {
      id: '1',
      pair: 'BTC/USD',
      type: 'buy',
      amount: 0.025,
      price: 2845.67,
      time: '2 min ago',
      status: 'completed'
    },
    {
      id: '2',
      pair: 'ETH/USD',
      type: 'sell',
      amount: 1.5,
      price: 1892.34,
      time: '15 min ago',
      status: 'completed'
    },
    {
      id: '3',
      pair: 'BTC/USD',
      type: 'buy',
      amount: 0.1,
      price: 2850.00,
      time: '1 hr ago',
      status: 'pending'
    },
    {
      id: '4',
      pair: 'ADA/USD',
      type: 'sell',
      amount: 1000,
      price: 0.45,
      time: '2 hr ago',
      status: 'completed'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new trade
      const newTrade: Trade = {
        id: Date.now().toString(),
        pair: ['BTC/USD', 'ETH/USD', 'ADA/USD'][Math.floor(Math.random() * 3)],
        type: Math.random() > 0.5 ? 'buy' : 'sell',
        amount: Math.random() * 2,
        price: Math.random() * 3000 + 1000,
        time: 'Just now',
        status: 'completed'
      };

      setTrades(prev => [newTrade, ...prev.slice(0, 4)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 p-4 sm:p-6 rounded-lg border border-blue-500/20 glow-card">
      <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">Recent Trades</h3>
      
      <div className="space-y-2 sm:space-y-3">
        {trades.map((trade) => (
          <div key={trade.id} className="flex items-center justify-between p-2 sm:p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-2 sm:space-x-3">
              {trade.type === 'buy' ? (
                <TrendingUp size={14} className="text-green-400 sm:w-4 sm:h-4" />
              ) : (
                <TrendingDown size={14} className="text-red-400 sm:w-4 sm:h-4" />
              )}
              <div>
                <p className="text-xs sm:text-sm font-medium text-white">{trade.pair}</p>
                <p className="text-xs text-gray-400">{trade.time}</p>
              </div>
            </div>
            
            <div className="text-right flex-shrink-0">
              <p className={`text-xs sm:text-sm font-medium ${
                trade.type === 'buy' ? 'text-green-400' : 'text-red-400'
              }`}>
                {trade.type.toUpperCase()}
              </p>
              <p className="text-xs text-gray-400 hidden sm:block">
                {trade.amount.toFixed(4)} @ ${trade.price.toFixed(2)}
              </p>
            </div>
            
            <div className="flex items-center ml-2">
              <span className={`text-xs px-1 sm:px-2 py-1 rounded-full ${
                trade.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                trade.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {trade.status.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};