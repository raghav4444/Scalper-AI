import React, { useEffect, useState } from "react";
import { tradingViewService } from "../services/tradingViewService";

const phrases = [
  "AI-Powered Insights",
  "Real-Time Signals",
  "Portfolio Analytics",
  "Pro Trading Tools",
];

interface TickerItem {
  symbol: string;
  price: string;
  change: string;
}

export const Hero: React.FC<{ setActiveTab: (tab: string) => void }> = ({
  setActiveTab,
}) => {
  // Mobile detection for performance optimization
  const isMobile = React.useMemo(() => {
    return (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth <= 768
    );
  }, []);

  // Typewriter effect
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (displayed.length < phrases[phraseIdx].length) {
        timeout = setTimeout(() => {
          setDisplayed(phrases[phraseIdx].slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1200);
      }
    } else {
      timeout = setTimeout(() => {
        setDisplayed("");
        setTyping(true);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }, 800);
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, phraseIdx]);

  // Real-time ticker data - reduced frequency on mobile
  const [tickerData, setTickerData] = useState<TickerItem[]>([]);
  useEffect(() => {
    const isMobileDevice =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth <= 768;
    const updateInterval = isMobileDevice ? 10000 : 3000; // 10s on mobile, 3s on desktop

    const updateTicker = () => {
      const all = tradingViewService.getAllMarketData();
      const symbols = ["BTCUSDT", "ETHUSDT", "AAPL", "TSLA", "EURUSD"];
      setTickerData(
        all
          .filter((d) => symbols.includes(d.symbol))
          .map((d) => ({
            symbol: d.symbol,
            price: d.price.toLocaleString(),
            change:
              (d.changePercent > 0 ? "+" : "") +
              d.changePercent.toFixed(2) +
              "%",
          }))
      );
    };
    updateTicker();
    const interval = setInterval(updateTicker, updateInterval);
    return () => clearInterval(interval);
  }, []);

  // Ticker animation - slower on mobile
  const [tickerOffset, setTickerOffset] = useState(0);
  useEffect(() => {
    const isMobileDevice =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth <= 768;
    const animationSpeed = isMobileDevice ? 100 : 30; // Slower animation on mobile

    const interval = setInterval(() => {
      setTickerOffset((o) => (o + 1) % (tickerData.length * 200));
    }, animationSpeed);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center text-center overflow-hidden px-2 sm:px-4 md:px-8 ${
        isMobile ? "bg-black" : "bg-gradient-to-b from-blue-900/60 to-gray-950"
      }`}
    >
      {/* Professional Trading Background */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        {/* Mobile-optimized static background */}
        {isMobile && (
          <div className="absolute inset-0 bg-black">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(45deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
                  linear-gradient(-45deg, rgba(59, 130, 246, 0.1) 25%, transparent 25%),
                  linear-gradient(45deg, transparent 75%, rgba(59, 130, 246, 0.1) 75%),
                  linear-gradient(-45deg, transparent 75%, rgba(59, 130, 246, 0.1) 75%)
                `,
                backgroundSize: "20px 20px",
                backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
              }}
            ></div>
          </div>
        )}
        {/* Trading Grid Pattern */}
        <div className="absolute inset-0 opacity-10 trading-grid">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        {/* Professional Trading Charts Background */}
        <div className="absolute inset-0 opacity-5 trading-charts">
          <div className="absolute top-10 left-10 w-32 h-20 border border-blue-500/20 rounded"></div>
          <div className="absolute top-10 right-10 w-32 h-20 border border-blue-500/20 rounded"></div>
          <div className="absolute bottom-10 left-10 w-32 h-20 border border-blue-500/20 rounded"></div>
          <div className="absolute bottom-10 right-10 w-32 h-20 border border-blue-500/20 rounded"></div>
        </div>

        {/* Animated Trading Lines */}
        <div className="absolute inset-0 opacity-20 trading-lines">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M0,50 Q25,30 50,50 T100,50"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="0.5"
              fill="none"
              className="animate-pulse"
            />
            <path
              d="M0,60 Q25,40 50,60 T100,60"
              stroke="rgba(59, 130, 246, 0.2)"
              strokeWidth="0.3"
              fill="none"
              className="animate-pulse"
              style={{ animationDelay: "1s" }}
            />
            <path
              d="M0,40 Q25,60 50,40 T100,40"
              stroke="rgba(59, 130, 246, 0.2)"
              strokeWidth="0.3"
              fill="none"
              className="animate-pulse"
              style={{ animationDelay: "2s" }}
            />
          </svg>
        </div>

        {/* Professional Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl trading-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl trading-glow"></div>
      </div>
      {/* Animated background shapes */}
      <div className="absolute -top-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-blue-800/20 rounded-full blur-3xl animate-pulse z-0" />
      <div className="absolute top-0 right-0 w-40 h-40 sm:w-72 sm:h-72 bg-blue-500/10 rounded-full blur-2xl animate-pulse z-0" />
      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Welcome to Your <span className="text-blue-400">Pro Trading</span>{" "}
          Dashboard
        </h1>
        <div className="h-10 flex items-center justify-center mb-4 w-full">
          <span className="text-lg sm:text-xl md:text-2xl font-mono text-blue-300 bg-blue-900/40 px-3 sm:px-4 py-1 rounded shadow-lg animate-fade-in">
            {displayed}
            <span className="text-blue-400 animate-pulse">|</span>
          </span>
        </div>
        {/* Live Ticker */}
        <div className="relative w-full max-w-2xl mx-auto overflow-hidden h-10 mb-8">
          <div
            className="absolute flex gap-4 sm:gap-8 whitespace-nowrap will-change-transform"
            style={{
              left: `-${tickerOffset}px`,
              transition: "left 0.1s linear",
            }}
          >
            {tickerData.concat(tickerData).map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 rounded bg-gray-900/80 border border-blue-500/10 shadow text-xs sm:text-sm font-mono"
              >
                <span className="text-blue-400 font-bold">{t.symbol}</span>
                <span className="text-white">{t.price}</span>
                <span
                  className={
                    t.change.startsWith("+") ? "text-green-400" : "text-red-400"
                  }
                >
                  {t.change}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto mb-8 px-2">
          All your trading tools, insights, and analytics in one beautiful,
          powerful dashboard.
        </p>
        <button
          className="px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 rounded-full font-semibold text-white text-base sm:text-lg shadow-xl transition-all duration-200 animate-glow hover:scale-105"
          onClick={() => setActiveTab("signals")}
        >
          Get Started
        </button>
      </div>
    </section>
  );
};
