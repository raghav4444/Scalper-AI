import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const TradingChart: React.FC = () => {
  const [chartData, setChartData] = useState<number[]>([]);
  const [currentPrice, setCurrentPrice] = useState(2845.67);
  const [priceChange, setPriceChange] = useState(2.3);

  useEffect(() => {
    // Generate initial chart data
    const initialData = Array.from({ length: 50 }, (_, i) => 
      2800 + Math.sin(i * 0.1) * 50 + Math.random() * 20
    );
    setChartData(initialData);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setChartData(prev => {
        const newData = [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.5) * 10];
        setCurrentPrice(newData[newData.length - 1]);
        setPriceChange((Math.random() - 0.5) * 5);
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const timeframes = ['1M', '5M', '15M', '1H', '4H', '1D'];
  const [selectedTimeframe, setSelectedTimeframe] = useState('1H');

  return (
    <div className="bg-gray-900 p-4 sm:p-6 rounded-lg border border-blue-500/20 glow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">BTC/USD</h3>
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <span className="text-xl sm:text-2xl font-bold text-white">
              ${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <div className="flex items-center">
              {priceChange > 0 ? (
                <TrendingUp size={20} className="text-green-400 mr-1" />
              ) : (
                <TrendingDown size={20} className="text-red-400 mr-1" />
              )}
              <span className={`text-sm ${priceChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {priceChange > 0 ? '+' : ''}{priceChange.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {timeframes.map(timeframe => (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-all duration-200 ${
                selectedTimeframe === timeframe
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>

      {/* Simulated Chart */}
      <div className="h-48 sm:h-64 relative">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          
          {chartData.length > 1 && (
            <>
              <path
                d={`M 0,${256 - ((chartData[0] - 2700) / 200) * 256} ${chartData.map((point, index) => 
                  `L ${(index / (chartData.length - 1)) * 100}%,${256 - ((point - 2700) / 200) * 256}`
                ).join(' ')}`}
                fill="url(#chartGradient)"
                stroke="#00d4ff"
                strokeWidth="2"
                className="drop-shadow-lg"
              />
              <path
                d={`M 0,${256 - ((chartData[0] - 2700) / 200) * 256} ${chartData.map((point, index) => 
                  `L ${(index / (chartData.length - 1)) * 100}%,${256 - ((point - 2700) / 200) * 256}`
                ).join(' ')} L 100%,256 L 0,256 Z`}
                fill="url(#chartGradient)"
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
};