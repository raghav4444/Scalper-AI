import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const WATCHLIST = [
  { symbol: "BTC/USD", price: 29450.12, change: 2.34, timeframe: "24h" },
  { symbol: "ETH/USD", price: 1850.75, change: -1.12, timeframe: "24h" },
  { symbol: "AAPL", price: 185.34, change: 0.78, timeframe: "1D" },
  { symbol: "TSLA", price: 265.89, change: 3.45, timeframe: "1D" },
];
const MARKET_OVERVIEW = [
  { name: "S&P 500", change: 0.45 },
  { name: "NASDAQ", change: -0.23 },
  { name: "DOW", change: 0.67 },
];
const SYMBOLS = [
  "BTC/USD",
  "ETH/USD",
  "AAPL",
  "TSLA",
  "MSFT",
  "GOOGL",
  "AMZN",
  "NVDA",
];

const DEFAULT_SYMBOL = "BTCUSD";
const DEFAULT_INTERVAL = "60";
const DEFAULT_CHART_TYPE = "1";

// TypeScript declaration for TradingView on window
declare global {
  interface Window {
    TradingView?: unknown;
  }
}

// Dynamically load TradingView script if not present
function useTradingViewScript(): boolean {
  const [loaded, setLoaded] = useState(!!window.TradingView);
  useEffect(() => {
    if (window.TradingView) {
      setLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return loaded;
}

// Map display symbol (e.g., ETH/USD) to Twelve Data format (e.g., ETHUSD)
function mapToTwelveDataSymbol(symbol: string): string {
  // Remove slashes and make uppercase
  return symbol.replace(/\W/g, "").toUpperCase();
}

export default function MarketsPage() {
  const tvScriptLoaded = useTradingViewScript();
  const [symbol, setSymbol] = useState(DEFAULT_SYMBOL);
  const [interval, setInterval] = useState(DEFAULT_INTERVAL);
  const [chartType, setChartType] = useState(DEFAULT_CHART_TYPE);
  const [search, setSearch] = useState("");
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [activeTab, setActiveTab] = useState("Technical Analysis");
  const tvWidgetRef = useRef<{ remove: () => void } | null>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // Real-time price and indicator state
  const [price, setPrice] = useState<number | null>(null);
  const [change, setChange] = useState<number | null>(null);
  const [changeAbs, setChangeAbs] = useState<number | null>(null);
  const [ma7, setMA7] = useState<number | null>(null);
  const [ma25, setMA25] = useState<number | null>(null);
  const [ma99, setMA99] = useState<number | null>(null);
  const [rsi, setRSI] = useState<number | null>(null);
  const [macd, setMACD] = useState<number | null>(null);
  const [stoch, setStoch] = useState<number | null>(null);

  // Helper: check if symbol is a crypto pair (BTCUSD, ETHUSD, etc.)
  function isCryptoSymbol(symbol: string) {
    return /^(BTC|ETH|BNB|SOL|ADA|XRP|DOGE|MATIC|AVAX|DOT|LINK|UNI|LTC|TRX|SHIB|ETC|FIL|APT|ARB|OP|INJ|STX|IMX|SUI|RNDR|NEAR|AAVE|GRT|MKR|SNX|CRV|COMP|1INCH|ALGO|ATOM|BCH|EOS|FTM|HBAR|KAVA|LDO|QNT|SAND|XLM|XTZ|ZEC|ZIL|ZRX)[A-Z]+$/i.test(
      symbol
    );
  }

  // Helper: map UI symbol to Binance symbol (e.g., ETH/USD or ETHUSD -> ethusdt)
  function toBinanceSymbol(symbol: string) {
    let s = symbol.replace(/[^a-zA-Z]/g, "").toLowerCase();
    if (!s.endsWith("usdt")) s = s + "usdt";
    return s;
  }

  // Binance WebSocket for crypto price (24hr ticker for true 24h change)
  useEffect(() => {
    if (!isCryptoSymbol(symbol)) return;
    const binanceSymbol = toBinanceSymbol(symbol);
    const ws = new WebSocket(
      `wss://stream.binance.com:9443/ws/${binanceSymbol}@ticker`
    );
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.c) {
        const newPrice = parseFloat(data.c);
        setPrice(Number.isFinite(newPrice) ? newPrice : null);
      }
      if (data.p && data.P) {
        // Absolute and percent change over 24h
        const abs = parseFloat(data.p);
        const pct = parseFloat(data.P);
        setChangeAbs(Number.isFinite(abs) ? abs : null);
        setChange(Number.isFinite(pct) ? pct : null);
      }
    };
    return () => ws.close();
  }, [symbol]);

  // Fetch real-time price and indicators (polling fallback for non-crypto only)
  useEffect(() => {
    if (isCryptoSymbol(symbol)) return; // Only run for non-crypto
    let isMounted = true;
    const fetchData = async () => {
      try {
        const apiKey = "demo";
        const tdSymbol = mapToTwelveDataSymbol(symbol);
        // Price
        const priceRes = await axios.get(
          `https://api.twelvedata.com/price?symbol=${tdSymbol}&apikey=${apiKey}`
        );
        const prevCloseRes = await axios.get(
          `https://api.twelvedata.com/quote?symbol=${tdSymbol}&apikey=${apiKey}`
        );
        // Indicators
        const ma7Res = await axios.get(
          `https://api.twelvedata.com/ma?symbol=${tdSymbol}&interval=1h&time_period=7&apikey=${apiKey}`
        );
        const ma25Res = await axios.get(
          `https://api.twelvedata.com/ma?symbol=${tdSymbol}&interval=1h&time_period=25&apikey=${apiKey}`
        );
        const ma99Res = await axios.get(
          `https://api.twelvedata.com/ma?symbol=${tdSymbol}&interval=1h&time_period=99&apikey=${apiKey}`
        );
        const rsiRes = await axios.get(
          `https://api.twelvedata.com/rsi?symbol=${tdSymbol}&interval=1h&apikey=${apiKey}`
        );
        const macdRes = await axios.get(
          `https://api.twelvedata.com/macd?symbol=${tdSymbol}&interval=1h&apikey=${apiKey}`
        );
        const stochRes = await axios.get(
          `https://api.twelvedata.com/stoch?symbol=${tdSymbol}&interval=1h&apikey=${apiKey}`
        );
        if (!isMounted) return;
        // Price and change
        const priceVal = parseFloat(priceRes.data.price);
        const prevClose = parseFloat(prevCloseRes.data.previous_close);
        setPrice(Number.isFinite(priceVal) ? priceVal : null);
        const chg =
          Number.isFinite(priceVal) &&
          Number.isFinite(prevClose) &&
          prevClose !== 0
            ? ((priceVal - prevClose) / prevClose) * 100
            : null;
        setChange(chg);
        setChangeAbs(
          Number.isFinite(priceVal) && Number.isFinite(prevClose)
            ? priceVal - prevClose
            : null
        );
        // Indicators
        setMA7(
          ma7Res.data.values &&
            ma7Res.data.values[0] &&
            ma7Res.data.values[0].ma &&
            !isNaN(parseFloat(ma7Res.data.values[0].ma))
            ? parseFloat(ma7Res.data.values[0].ma)
            : null
        );
        setMA25(
          ma25Res.data.values &&
            ma25Res.data.values[0] &&
            ma25Res.data.values[0].ma &&
            !isNaN(parseFloat(ma25Res.data.values[0].ma))
            ? parseFloat(ma25Res.data.values[0].ma)
            : null
        );
        setMA99(
          ma99Res.data.values &&
            ma99Res.data.values[0] &&
            ma99Res.data.values[0].ma &&
            !isNaN(parseFloat(ma99Res.data.values[0].ma))
            ? parseFloat(ma99Res.data.values[0].ma)
            : null
        );
        setRSI(
          rsiRes.data.values &&
            rsiRes.data.values[0] &&
            rsiRes.data.values[0].rsi &&
            !isNaN(parseFloat(rsiRes.data.values[0].rsi))
            ? parseFloat(rsiRes.data.values[0].rsi)
            : null
        );
        setMACD(
          macdRes.data.values &&
            macdRes.data.values[0] &&
            macdRes.data.values[0].macd &&
            !isNaN(parseFloat(macdRes.data.values[0].macd))
            ? parseFloat(macdRes.data.values[0].macd)
            : null
        );
        setStoch(
          stochRes.data.values &&
            stochRes.data.values[0] &&
            stochRes.data.values[0].stoch &&
            !isNaN(parseFloat(stochRes.data.values[0].stoch))
            ? parseFloat(stochRes.data.values[0].stoch)
            : null
        );
      } catch {
        setPrice(null);
        setChange(null);
        setChangeAbs(null);
        setMA7(null);
        setMA25(null);
        setMA99(null);
        setRSI(null);
        setMACD(null);
        setStoch(null);
      }
    };
    fetchData();
    const intervalId = window.setInterval(fetchData, 10000); // update every 10s
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [symbol, interval]);

  // TradingView widget loader
  useEffect(() => {
    if (!tvScriptLoaded) return;
    if (!window.TradingView || typeof window.TradingView !== "object") return;
    if (
      tvWidgetRef.current &&
      typeof tvWidgetRef.current.remove === "function"
    ) {
      tvWidgetRef.current.remove();
      tvWidgetRef.current = null;
    }
    // @ts-expect-error: TradingView is a global script, not typed
    tvWidgetRef.current = new window.TradingView.widget({
      autosize: true,
      symbol,
      interval,
      timezone: "Etc/UTC",
      theme: "dark",
      style: chartType,
      locale: "in",
      toolbar_bg: "#1e222d",
      enable_publishing: false,
      hide_top_toolbar: false,
      hide_side_toolbar: false,
      allow_symbol_change: true,
      container_id: "tradingview-chart",
    });
  }, [tvScriptLoaded, symbol, interval, chartType]);

  // Responsive chart reload on resize
  useEffect(() => {
    if (!tvScriptLoaded) return;
    const handleResize = () => {
      if (!window.TradingView || typeof window.TradingView !== "object") return;
      if (
        tvWidgetRef.current &&
        typeof tvWidgetRef.current.remove === "function"
      ) {
        tvWidgetRef.current.remove();
        tvWidgetRef.current = null;
      }
      // @ts-expect-error: TradingView is a global script, not typed
      tvWidgetRef.current = new window.TradingView.widget({
        autosize: true,
        symbol,
        interval,
        timezone: "Etc/UTC",
        theme: "dark",
        style: chartType,
        locale: "in",
        toolbar_bg: "#1e222d",
        enable_publishing: false,
        hide_top_toolbar: false,
        hide_side_toolbar: false,
        allow_symbol_change: true,
        container_id: "tradingview-chart",
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [tvScriptLoaded, symbol, interval, chartType]);

  // Symbol search results
  const filteredSymbols =
    search.length > 1
      ? SYMBOLS.filter((s) => s.toLowerCase().includes(search.toLowerCase()))
      : [];

  return (
    <div className="bg-gray-900 text-white font-sans min-h-screen">
      {/* Modals */}
      {showSignIn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowSignIn(false)}
        >
          <div
            className="bg-gray-800 rounded shadow-lg p-6 w-80"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Sign In</h3>
            <input
              type="text"
              placeholder="Email"
              className="w-full mb-2 px-3 py-2 bg-gray-700 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 px-3 py-2 bg-gray-700 rounded"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
              Login
            </button>
          </div>
        </div>
      )}
      {showSignUp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowSignUp(false)}
        >
          <div
            className="bg-gray-800 rounded shadow-lg p-6 w-80"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Create Account</h3>
            <input
              type="text"
              placeholder="Email"
              className="w-full mb-2 px-3 py-2 bg-gray-700 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-2 px-3 py-2 bg-gray-700 rounded"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full mb-4 px-3 py-2 bg-gray-700 rounded"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
              Register
            </button>
          </div>
        </div>
      )}
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="sidebar w-full md:w-64 h-screen overflow-y-auto border-r border-gray-800 bg-[#1e222d]">
          <div className="p-4">
            <div className="symbol-search relative mb-4 bg-[#2a2e39] rounded">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search symbol..."
                className="w-full bg-gray-800 text-white px-4 py-2 rounded focus:outline-none"
              />
              <i className="fas fa-search absolute right-3 top-3 text-gray-400"></i>
              {filteredSymbols.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-gray-800 rounded shadow-lg max-h-60 overflow-y-auto">
                  {filteredSymbols.map((s) => (
                    <div
                      key={s}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                      onClick={() => {
                        setSymbol(s.replace("/", ""));
                        setSearch("");
                      }}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Watchlist</h3>
              <div className="space-y-1">
                {WATCHLIST.map((item) => (
                  <div
                    key={item.symbol}
                    className="watchlist-item p-2 rounded cursor-pointer hover:bg-[#2a2e39]"
                    onClick={() => setSymbol(item.symbol.replace("/", ""))}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.symbol}</span>
                      <span
                        className={
                          item.change > 0 ? "text-green-500" : "text-red-500"
                        }
                      >
                        {item.change > 0 ? "+" : ""}
                        {item.change}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>${item.price.toLocaleString()}</span>
                      <span>{item.timeframe}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Market Overview</h3>
              <div className="space-y-2">
                {MARKET_OVERVIEW.map((m) => (
                  <div
                    key={m.name}
                    className="p-2 bg-gray-800 rounded flex justify-between"
                  >
                    <span>{m.name}</span>
                    <span
                      className={
                        m.change > 0 ? "text-green-500" : "text-red-500"
                      }
                    >
                      {m.change > 0 ? "+" : ""}
                      {m.change}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          {/* Symbol Header */}
          <div className="market-data px-4 py-3 border-b border-gray-800 bg-[#2a2e39]">
            <div className="flex flex-wrap items-center justify-between">
              <div className="flex items-center space-x-4 mb-2 md:mb-0">
                <h2 className="text-xl font-bold">
                  {symbol.includes("USD")
                    ? symbol.replace("USD", "/USD")
                    : symbol}
                </h2>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-2xl font-bold">
                    {price !== null
                      ? `$${price.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`
                      : "—"}
                  </div>
                  <div
                    className={
                      change !== null && change > 0
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {change !== null
                      ? `${change > 0 ? "+" : ""}${change.toFixed(2)}% (${
                          changeAbs !== null
                            ? (changeAbs > 0 ? "+" : "") + changeAbs.toFixed(2)
                            : ""
                        })`
                      : "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Chart Controls */}
          <div className="bg-gray-800 px-4 py-2 flex flex-wrap items-center justify-between border-b border-gray-700">
            <div className="flex space-x-1 mb-2 md:mb-0 timeframe-buttons">
              {[
                { label: "1H", value: "60" },
                { label: "4H", value: "240" },
                { label: "1D", value: "D" },
                { label: "1W", value: "W" },
                { label: "1M", value: "M" },
              ].map((tf) => (
                <button
                  key={tf.value}
                  className={`px-3 py-1 rounded text-sm ${
                    interval === tf.value
                      ? "bg-blue-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                  onClick={() => setInterval(tf.value)}
                >
                  {tf.label}
                </button>
              ))}
            </div>
            <div className="flex space-x-2 chart-type-buttons">
              {[
                { icon: "fa-chart-line", value: "1" },
                { icon: "fa-chart-bar", value: "0" },
                { icon: "fa-chart-candlestick", value: "9" },
                { icon: "fa-ruler", value: "ruler" },
                { icon: "fa-pen", value: "pen" },
              ].map((ct) => (
                <button
                  key={ct.value}
                  className={`px-3 py-1 rounded text-sm ${
                    chartType === ct.value
                      ? "bg-blue-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                  onClick={() => setChartType(ct.value)}
                >
                  <i className={`fas ${ct.icon}`}></i>
                </button>
              ))}
            </div>
          </div>
          {/* TradingView Chart Widget */}
          <div
            className="chart-container"
            style={{ height: 500, backgroundColor: "#1e222d" }}
          >
            <div
              id="tradingview-chart"
              ref={chartContainerRef}
              className="h-full"
            />
          </div>
          {/* Bottom Tabs */}
          <div className="bg-gray-800 border-t border-gray-700">
            <div className="flex border-b border-gray-700">
              {["Technical Analysis", "News", "Stats", "Ideas"].map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-3 font-medium ${
                    activeTab === tab
                      ? "tab-active border-b-2 border-blue-600 text-blue-500"
                      : "text-gray-400 hover:text-white"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-4">
              {activeTab === "Technical Analysis" && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">
                    Technical Indicators
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Placeholder indicator cards */}
                    <div className="bg-gray-700 p-4 rounded">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">Moving Averages</span>
                        <span className="text-green-500">Buy</span>
                      </div>
                      <div className="text-sm text-gray-400">
                        <div className="flex justify-between py-1">
                          <span>MA7</span>
                          <span>
                            {ma7 !== null
                              ? `$${ma7.toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}`
                              : "—"}
                          </span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>MA25</span>
                          <span>
                            {ma25 !== null
                              ? `$${ma25.toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}`
                              : "—"}
                          </span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>MA99</span>
                          <span>
                            {ma99 !== null
                              ? `$${ma99.toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}`
                              : "—"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-700 p-4 rounded">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">Oscillators</span>
                        <span className="text-yellow-500">Neutral</span>
                      </div>
                      <div className="text-sm text-gray-400">
                        <div className="flex justify-between py-1">
                          <span>RSI</span>
                          <span>{rsi !== null ? rsi.toFixed(1) : "—"}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>MACD</span>
                          <span>{macd !== null ? macd.toFixed(2) : "—"}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Stoch</span>
                          <span>{stoch !== null ? stoch.toFixed(1) : "—"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-700 p-4 rounded">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">Summary</span>
                        <span className="text-green-500">Strong Buy</span>
                      </div>
                      <div className="text-sm text-gray-400">
                        <div className="flex justify-between py-1">
                          <span>Buy Signals</span>
                          <span>8</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Sell Signals</span>
                          <span>2</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Neutral</span>
                          <span>3</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab !== "Technical Analysis" && (
                <div className="text-gray-400">Coming soon...</div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
