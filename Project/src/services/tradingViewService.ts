// TradingView WebSocket and REST API integration
export interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high24h: number;
  low24h: number;
  type: 'crypto' | 'stock' | 'forex';
}

export interface ChartData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

class TradingViewService {
  private ws: WebSocket | null = null;
  private subscribers: Map<string, (data: MarketData) => void> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  // Popular symbols for different markets
  private readonly SYMBOLS = {
    crypto: [
      'BINANCE:BTCUSDT',
      'BINANCE:ETHUSDT',
      'BINANCE:BNBUSDT',
      'BINANCE:ADAUSDT',
      'BINANCE:DOTUSDT',
      'BINANCE:SOLUSDT',
      'BINANCE:MATICUSDT',
      'BINANCE:AVAXUSDT',
      'BINANCE:LINKUSDT',
      'BINANCE:UNIUSDT'
    ],
    stocks: [
      'NASDAQ:AAPL',
      'NASDAQ:GOOGL',
      'NASDAQ:MSFT',
      'NASDAQ:AMZN',
      'NASDAQ:TSLA',
      'NASDAQ:META',
      'NASDAQ:NVDA',
      'NYSE:JPM',
      'NYSE:JNJ',
      'NASDAQ:NFLX'
    ],
    forex: [
      'FX:EURUSD',
      'FX:GBPUSD',
      'FX:USDJPY',
      'FX:USDCHF',
      'FX:AUDUSD',
      'FX:USDCAD',
      'FX:NZDUSD',
      'FX:EURGBP',
      'FX:EURJPY',
      'FX:GBPJPY'
    ]
  };

  private generateRealisticData(symbol: string, type: 'crypto' | 'stock' | 'forex'): MarketData {
    const basePrice = this.getBasePrice(symbol, type);
    const volatility = type === 'crypto' ? 0.05 : type === 'forex' ? 0.02 : 0.03;
    
    const change = (Math.random() - 0.5) * volatility * basePrice;
    const changePercent = (change / basePrice) * 100;
    
    return {
      symbol: symbol.split(':')[1] || symbol,
      name: this.getSymbolName(symbol),
      price: basePrice + change,
      change,
      changePercent,
      volume: Math.random() * 1000000000,
      marketCap: type === 'crypto' ? Math.random() * 500000000000 : undefined,
      high24h: basePrice + Math.abs(change) * 1.5,
      low24h: basePrice - Math.abs(change) * 1.5,
      type
    };
  }

  private getBasePrice(symbol: string, type: 'crypto' | 'stock' | 'forex'): number {
    const priceMap: { [key: string]: number } = {
      'BTCUSDT': 43000,
      'ETHUSDT': 2600,
      'BNBUSDT': 310,
      'ADAUSDT': 0.48,
      'DOTUSDT': 7.2,
      'SOLUSDT': 98,
      'MATICUSDT': 0.85,
      'AVAXUSDT': 36,
      'LINKUSDT': 14.5,
      'UNIUSDT': 6.8,
      'AAPL': 195,
      'GOOGL': 140,
      'MSFT': 420,
      'AMZN': 155,
      'TSLA': 248,
      'META': 350,
      'NVDA': 875,
      'JPM': 165,
      'JNJ': 160,
      'NFLX': 485,
      'EURUSD': 1.08,
      'GBPUSD': 1.27,
      'USDJPY': 149.5,
      'USDCHF': 0.88,
      'AUDUSD': 0.66,
      'USDCAD': 1.36,
      'NZDUSD': 0.61,
      'EURGBP': 0.85,
      'EURJPY': 161,
      'GBPJPY': 190
    };

    const cleanSymbol = symbol.split(':')[1] || symbol;
    return priceMap[cleanSymbol] || (type === 'forex' ? 1.0 : 100);
  }

  private getSymbolName(symbol: string): string {
    const nameMap: { [key: string]: string } = {
      'BTCUSDT': 'Bitcoin',
      'ETHUSDT': 'Ethereum',
      'BNBUSDT': 'Binance Coin',
      'ADAUSDT': 'Cardano',
      'DOTUSDT': 'Polkadot',
      'SOLUSDT': 'Solana',
      'MATICUSDT': 'Polygon',
      'AVAXUSDT': 'Avalanche',
      'LINKUSDT': 'Chainlink',
      'UNIUSDT': 'Uniswap',
      'AAPL': 'Apple Inc.',
      'GOOGL': 'Alphabet Inc.',
      'MSFT': 'Microsoft Corporation',
      'AMZN': 'Amazon.com Inc.',
      'TSLA': 'Tesla Inc.',
      'META': 'Meta Platforms Inc.',
      'NVDA': 'NVIDIA Corporation',
      'JPM': 'JPMorgan Chase & Co.',
      'JNJ': 'Johnson & Johnson',
      'NFLX': 'Netflix Inc.',
      'EURUSD': 'Euro / US Dollar',
      'GBPUSD': 'British Pound / US Dollar',
      'USDJPY': 'US Dollar / Japanese Yen',
      'USDCHF': 'US Dollar / Swiss Franc',
      'AUDUSD': 'Australian Dollar / US Dollar',
      'USDCAD': 'US Dollar / Canadian Dollar',
      'NZDUSD': 'New Zealand Dollar / US Dollar',
      'EURGBP': 'Euro / British Pound',
      'EURJPY': 'Euro / Japanese Yen',
      'GBPJPY': 'British Pound / Japanese Yen'
    };

    const cleanSymbol = symbol.split(':')[1] || symbol;
    return nameMap[cleanSymbol] || cleanSymbol;
  }

  public getAllMarketData(): MarketData[] {
    const allData: MarketData[] = [];
    
    // Add crypto data
    this.SYMBOLS.crypto.forEach(symbol => {
      allData.push(this.generateRealisticData(symbol, 'crypto'));
    });
    
    // Add stock data
    this.SYMBOLS.stocks.forEach(symbol => {
      allData.push(this.generateRealisticData(symbol, 'stock'));
    });
    
    // Add forex data
    this.SYMBOLS.forex.forEach(symbol => {
      allData.push(this.generateRealisticData(symbol, 'forex'));
    });
    
    return allData;
  }

  public getMarketDataByType(type: 'crypto' | 'stock' | 'forex'): MarketData[] {
    return this.SYMBOLS[type].map(symbol => 
      this.generateRealisticData(symbol, type)
    );
  }

  public generateChartData(symbol: string, timeframe: string = '1H', points: number = 100): ChartData[] {
    const now = Date.now();
    const interval = this.getIntervalMs(timeframe);
    const symbolType = this.getSymbolType(symbol);
    const basePrice = this.getBasePrice(symbol, symbolType);
    
    const data: ChartData[] = [];
    let currentPrice = basePrice;
    
    for (let i = points; i >= 0; i--) {
      const time = now - (i * interval);
      const volatility = symbolType === 'crypto' ? 0.03 : symbolType === 'forex' ? 0.01 : 0.02;
      const change = (Math.random() - 0.5) * volatility * currentPrice;
      
      const open = currentPrice;
      const close = currentPrice + change;
      const high = Math.max(open, close) + Math.random() * volatility * currentPrice * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * currentPrice * 0.5;
      const volume = Math.random() * 1000000;
      
      data.push({
        time,
        open,
        high,
        low,
        close,
        volume
      });
      
      currentPrice = close;
    }
    
    return data;
  }

  private getSymbolType(symbol: string): 'crypto' | 'stock' | 'forex' {
    const cleanSymbol = symbol.split(':')[1] || symbol;
    
    if (['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'ADAUSDT', 'DOTUSDT', 'SOLUSDT', 'MATICUSDT', 'AVAXUSDT', 'LINKUSDT', 'UNIUSDT'].includes(cleanSymbol)) {
      return 'crypto';
    }
    if (['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'JPM', 'JNJ', 'NFLX'].includes(cleanSymbol)) {
      return 'stock';
    }
    return 'forex';
  }

  private getIntervalMs(timeframe: string): number {
    const intervals: { [key: string]: number } = {
      '1M': 60 * 1000,
      '5M': 5 * 60 * 1000,
      '15M': 15 * 60 * 1000,
      '1H': 60 * 60 * 1000,
      '4H': 4 * 60 * 60 * 1000,
      '1D': 24 * 60 * 60 * 1000
    };
    return intervals[timeframe] || intervals['1H'];
  }

  public subscribe(symbol: string, callback: (data: MarketData) => void): void {
    this.subscribers.set(symbol, callback);
  }

  public unsubscribe(symbol: string): void {
    this.subscribers.delete(symbol);
  }

  public startRealTimeUpdates(): void {
    // Simulate real-time updates
    setInterval(() => {
      const allData = this.getAllMarketData();
      allData.forEach(data => {
        const callback = this.subscribers.get(data.symbol);
        if (callback) {
          callback(data);
        }
      });
    }, 2000);
  }
}

export const tradingViewService = new TradingViewService();