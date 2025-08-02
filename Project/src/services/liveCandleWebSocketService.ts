// Real-time candle WebSocket service for Twelve Data
// Demo API key (public, limited): "demo"

export interface LiveCandle {
  datetime: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function subscribeTwelveDataCandles(
  symbol: string,
  interval: string,
  onCandle: (candle: LiveCandle) => void
): () => void {
  const ws = new WebSocket(`wss://ws.twelvedata.com/v1/marketdata?apikey=demo`);

  ws.onopen = () => {
    ws.send(
      JSON.stringify({
        action: "subscribe",
        params: {
          symbols: symbol,
          intervals: interval,
          // type: "candles" // default is candles
        },
      })
    );
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.event === "candle") {
        const c = data.candle;
        onCandle({
          datetime: c.datetime,
          open: parseFloat(c.open),
          high: parseFloat(c.high),
          low: parseFloat(c.low),
          close: parseFloat(c.close),
          volume: parseFloat(c.volume),
        });
      }
    } catch {
      // ignore parse errors
    }
  };

  return () => {
    ws.close();
  };
}
