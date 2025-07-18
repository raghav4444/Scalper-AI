import React from "react";
import { Star } from "lucide-react";

const brokers = [
  {
    name: "FOREX.com",
    logo: "https://assets.tradingview.com/brokers-logos/forexcom.png",
    assets: "Forex",
    rating: 4.6,
    reviews: "12.7K",
    accounts: "139K",
    promo: "Get up to $10K cashback",
    affiliate: "#",
  },
  {
    name: "OKX",
    logo: "https://assets.tradingview.com/brokers-logos/okx.png",
    assets: "Crypto",
    rating: 4.7,
    reviews: "16.7K",
    accounts: "182.1K",
    promo: "",
    affiliate: "#",
  },
  {
    name: "AMP Futures",
    logo: "https://assets.tradingview.com/brokers-logos/ampfutures.png",
    assets: "Futures",
    rating: 4.6,
    reviews: "6.9K",
    accounts: "25K",
    promo: "",
    affiliate: "#",
  },
  {
    name: "moomoo",
    logo: "https://assets.tradingview.com/brokers-logos/moomoo.png",
    assets: "Stocks, ETFs",
    rating: 4.6,
    reviews: "3.1K",
    accounts: "29.2K",
    promo: "8.1% APY + 60 Free Stocks",
    affiliate: "#",
  },
  {
    name: "OANDA",
    logo: "https://assets.tradingview.com/brokers-logos/oanda.png",
    assets: "Forex",
    rating: 4.5,
    reviews: "28.2K",
    accounts: "245.1K",
    promo: "Free TradingView plan",
    affiliate: "#",
  },
  {
    name: "TradeStation",
    logo: "https://assets.tradingview.com/brokers-logos/tradestation.png",
    assets: "Stocks, Futures, Options",
    rating: 4.5,
    reviews: "15.7K",
    accounts: "111.5K",
    promo: "$150 + $0 Options Contract Fees",
    affiliate: "#",
  },
];

export const Brokers: React.FC = () => (
  <div className="min-h-screen bg-gray-950 text-white">
    {/* Hero Section */}
    <section className="py-16 text-center bg-gradient-to-b from-blue-900/60 to-gray-950">
      <h1 className="text-4xl sm:text-5xl font-bold mb-4">Made to Trade</h1>
      <p className="text-lg text-gray-300 max-w-xl mx-auto mb-8">
        Get trading with verified brokers today.
      </p>
    </section>

    {/* Brokers Grid */}
    <section className="py-16 max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {brokers.map((broker) => (
          <div
            key={broker.name}
            className="bg-gray-900 rounded-2xl shadow-xl border border-blue-500/20 glow-card p-8 flex flex-col items-center"
          >
            {/* Logo Letter Placeholder */}
            <div className="w-16 h-16 rounded-full bg-blue-800 flex items-center justify-center mb-4 text-3xl font-bold text-white">
              {broker.name[0]}
            </div>
            <h3 className="text-xl font-semibold mb-1 text-white">
              {broker.name}
            </h3>
            <span className="text-blue-400 text-sm mb-2">{broker.assets}</span>
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.round(broker.rating)
                      ? "text-yellow-400"
                      : "text-gray-600"
                  }
                  fill={i < Math.round(broker.rating) ? "#fbbf24" : "none"}
                />
              ))}
              <span className="ml-2 text-gray-300 text-sm">
                {broker.rating}
              </span>
            </div>
            <div className="flex gap-4 text-gray-400 text-xs mb-2">
              <span>{broker.reviews} Reviews</span>
              <span>{broker.accounts} Accounts</span>
            </div>
            {broker.promo && (
              <div className="bg-blue-800/30 text-blue-300 rounded px-3 py-1 text-xs mb-3">
                {broker.promo}
              </div>
            )}
            <div className="flex gap-3 mt-2">
              <a
                href={broker.affiliate}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 border border-blue-500 text-blue-400 rounded-lg font-semibold text-sm bg-transparent hover:bg-blue-900/30 transition"
              >
                Open Account
              </a>
              <a
                href={broker.affiliate}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white text-sm shadow-lg transition"
              >
                Trade Now
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
