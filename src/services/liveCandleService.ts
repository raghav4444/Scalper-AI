import axios from "axios";

export interface Candle {
  datetime: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface TwelveDataCandle {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
}

export async function fetchTwelveDataCandles(
  symbol: string = "AAPL",
  interval: string = "1min",
  apikey: string
): Promise<Candle[]> {
  const url = `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&outputsize=100&apikey=${apikey}`;
  const response = await axios.get(url);
  if (!response.data.values)
    throw new Error(response.data.message || "No data");
  return (response.data.values as TwelveDataCandle[]).map((d) => ({
    datetime: d.datetime,
    open: parseFloat(d.open),
    high: parseFloat(d.high),
    low: parseFloat(d.low),
    close: parseFloat(d.close),
    volume: parseFloat(d.volume),
  }));
}
