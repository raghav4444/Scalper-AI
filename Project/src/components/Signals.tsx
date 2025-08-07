import React, { useState } from "react";
import {
  Clock,
  Calendar,
  ArrowRight,
  FileText,
  BookOpen,
  BarChart2,
  CreditCard,
  Settings,
  Upload,
  Info,
  Image as ImageIcon,
} from "lucide-react";

type TradingToolItem = {
  label: string;
  icon: React.ElementType;
  id: "dashboard" | "swing" | "scalp";
};
type SidebarItem = { label: string; icon: React.ElementType };

type SidebarSection =
  | { section: "TRADING TOOLS"; items: TradingToolItem[] }
  | { section: string; items: SidebarItem[] };

const sidebar: SidebarSection[] = [
  {
    section: "TRADING TOOLS",
    items: [
      { label: "Swing Trading", icon: Calendar, id: "swing" },
      { label: "Scalp Trading", icon: Clock, id: "scalp" },
    ],
  },
  {
    section: "ANALYSIS & LEARNING",
    items: [
      { label: "Trade Reviews", icon: FileText },
      { label: "Learning", icon: BookOpen },
    ],
  },
  {
    section: "ACCOUNT",
    items: [
      { label: "Plans", icon: CreditCard },
      { label: "Settings", icon: Settings },
    ],
  },
];

const tradingModes = {
  swing: {
    label: "Swing Trading",
    icon: Calendar,
    subtitle: "Analyze charts for multi-day to multi-week trade opportunities",
    alert:
      "All analysis provided is for educational and informational purposes only. Trading involves risk. Always conduct your own research and consider consulting a financial advisor before making investment decisions.",
    cardDesc: "Analyze charts for multi-day to multi-week trade opportunities",
    calc: {
      link: "Using 4-hour timeframe settings",
      balance: 10000,
      risk: 1.25,
      stop: 15,
      take: 30,
      riskText: "Recommended: 1.25% for 4-hour",
      stopText: "Recommended: 15 points (1.5×ATR) for 4-hour",
      takeText: "Auto-calculated at 2:1 risk-reward ratio (3×ATR)",
    },
  },
  scalp: {
    label: "Scalp Trading",
    icon: Clock,
    subtitle:
      "Analyze charts for ultra-short term trades held for seconds to minutes",
    alert:
      "All analysis provided is for educational and informational purposes only. Trading involves risk. Always conduct your own research and consider consulting a financial advisor before making investment decisions.",
    cardDesc: "Get immediate trade opportunities for quick, short-term profits",
    calc: {
      link: "Using 1-min scalping timeframe settings",
      balance: 10000,
      risk: 0.25,
      stop: 6,
      take: 7.8,
      riskText: "Recommended: 0.25% for 1-min scalping",
      stopText: "Recommended: 6 points (0.8×ATR) for 1-min scalping",
      takeText: "Auto-calculated at 1.3:1 risk-reward ratio (1×ATR)",
    },
  },
};

function mockSignalResult(mode: "swing" | "scalp") {
  return {
    entry: mode === "swing" ? 45210 : 45250,
    stop: mode === "swing" ? 45060 : 45244,
    take: mode === "swing" ? 45470 : 45258,
    winRate: mode === "swing" ? 68 : 72,
    rr: mode === "swing" ? 2.0 : 1.3,
    type: mode === "swing" ? "Long" : "Short",
    asset: "BTCUSD",
    time: mode === "swing" ? "4H" : "1m",
  };
}

export const Signals: React.FC = () => {
  const [activeSection, setActiveSection] = useState<
    "scalp" | "swing" | "plans" | "learning"
  >("scalp");
  const [showPlans, setShowPlans] = useState(false);
  const [tab, setTab] = useState<"setup" | "history">("setup");
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [calc, setCalc] = useState(
    () => tradingModes[activeSection as "scalp" | "swing"].calc
  );
  const [showResult, setShowResult] = useState(false);
  const modeData = tradingModes[activeSection as "scalp" | "swing"];
  const [showJournal, setShowJournal] = useState(false);
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      date: "2024-07-19",
      title: "BTCUSD scalp",
      tags: ["scalp", "BTC"],
      notes: "Quick scalp, entered on breakout, exited at resistance.",
      pnl: "+$120",
    },
    {
      id: 2,
      date: "2024-07-18",
      title: "AAPL swing",
      tags: ["swing", "AAPL"],
      notes: "Held for 3 days, exited on earnings.",
      pnl: "-$50",
    },
  ]);
  const [editingEntry, setEditingEntry] = useState<number | null>(null);
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [entryForm, setEntryForm] = useState<{
    id: number | null;
    date: string;
    title: string;
    tags: string;
    notes: string;
    pnl: string;
  }>({ id: null, date: "", title: "", tags: "", notes: "", pnl: "" });
  const [journalSearch, setJournalSearch] = useState("");
  const [journalTag, setJournalTag] = useState("");
  const [journalSort, setJournalSort] = useState<"date" | "pnl" | "tag">(
    "date"
  );
  const [expandedEntry, setExpandedEntry] = useState<number | null>(null);
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const pricingPlans = [
    {
      name: "Free",
      price: "Free",
      period: "Trial",
      features: ["Free courses", "5 premium videos", "Notify me, Lite"],
      button: "Sign Up",
      highlight: false,
      annualPrice: "Free",
      annualPeriod: "Trial",
      badge: "",
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month, billed monthly",
      features: [
        "All courses and videos",
        "Source files, ePub",
        "Certificates, Tests",
        "UI icons, illustrations",
        "Commercial use",
      ],
      button: "Subscribe",
      highlight: true,
      annualPrice: "$190",
      annualPeriod: "per year, billed annually",
      badge: "2 months free",
    },
    {
      name: "Team",
      price: "$25",
      period: "per member, per month, billed monthly",
      features: [
        "5 users",
        "Manage subscriptions",
        "Team progress",
        "Team images",
      ],
      button: "Subscribe",
      highlight: false,
      annualPrice: "$250",
      annualPeriod: "per member, per year, billed annually",
      badge: "2 months free",
    },
  ];

  // Filtered and sorted entries
  const filteredEntries = journalEntries
    .filter(
      (e) =>
        (!journalSearch ||
          e.title.toLowerCase().includes(journalSearch.toLowerCase()) ||
          e.notes.toLowerCase().includes(journalSearch.toLowerCase()) ||
          e.tags
            .join(",")
            .toLowerCase()
            .includes(journalSearch.toLowerCase())) &&
        (!journalTag || e.tags.includes(journalTag))
    )
    .sort((a, b) => {
      if (journalSort === "date") return b.date.localeCompare(a.date);
      if (journalSort === "pnl")
        return (parseFloat(b.pnl) || 0) - (parseFloat(a.pnl) || 0);
      if (journalSort === "tag")
        return (a.tags[0] || "").localeCompare(b.tags[0] || "");
      return 0;
    });

  // Summary stats
  const totalTrades = journalEntries.length;
  const wins = journalEntries.filter((e) => !e.pnl.startsWith("-")).length;
  const winRate = totalTrades ? Math.round((wins / totalTrades) * 100) : 0;
  const totalPnl = journalEntries.reduce(
    (sum, e) => sum + (parseFloat(e.pnl) || 0),
    0
  );

  // Export handlers
  const exportCSV = () => {
    const rows = [
      ["Date", "Title", "Tags", "Notes", "P&L"],
      ...journalEntries.map((e) => [
        e.date,
        e.title,
        e.tags.join(","),
        e.notes,
        e.pnl,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((x) => '"' + x.replace(/"/g, '""') + '"').join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "journal.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(journalEntries, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "journal.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Handle image upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setImageUrl(URL.createObjectURL(e.target.files[0]));
    }
  };
  const removeImage = () => {
    setImage(null);
    setImageUrl(null);
  };

  // Handle calculator changes
  const handleCalcChange = (field: string, value: number) => {
    setCalc((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-calc take profit for demo
      if (field === "risk" || field === "stop") {
        if (activeSection === "swing") {
          updated.take = Math.round(updated.stop * 2);
        } else {
          updated.take = +(updated.stop * 1.3).toFixed(2);
        }
      }
      return updated;
    });
  };

  // Handle calculator submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResult(true);
  };

  // Mock trade history
  const tradeHistory = [
    {
      date: "2024-07-18",
      asset: "BTCUSD",
      type: "Long",
      entry: 45210,
      exit: 45470,
      pnl: "+2.1%",
    },
    {
      date: "2024-07-17",
      asset: "BTCUSD",
      type: "Short",
      entry: 45300,
      exit: 45100,
      pnl: "+1.5%",
    },
    {
      date: "2024-07-16",
      asset: "BTCUSD",
      type: "Long",
      entry: 45000,
      exit: 45200,
      pnl: "+0.9%",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col md:flex-row">
      {/* Toast */}
      {/* <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {toast}
        </div> */}
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 border-r border-blue-500/20 flex-shrink-0 flex flex-col py-8 px-4 md:px-6">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-white mb-2">
            Trading Assistant
          </h1>
          <p className="text-xs text-gray-400">
            Navigate your trading tools and settings.
          </p>
        </div>
        {sidebar.map((section, sectionIdx) => (
          <div key={section.section} className="mb-6">
            <h3 className="text-xs font-semibold text-gray-400 mb-3 tracking-widest">
              {section.section}
            </h3>
            <div className="flex flex-col gap-1">
              {section.items.map((item) => {
                if (sectionIdx === 0) {
                  // TRADING TOOLS
                  const tool = item as TradingToolItem;
                  const isActive =
                    (tool.id === "scalp" && activeSection === "scalp") ||
                    (tool.id === "swing" && activeSection === "swing");
                  const isMode = tool.id === "swing" || tool.id === "scalp";
                  return (
                    <button
                      key={tool.label}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-base font-medium transition-all
                        ${
                          isActive
                            ? "bg-blue-700 text-white"
                            : "bg-gray-950 text-gray-200 hover:bg-blue-900/40"
                        }
                      `}
                      onClick={
                        isMode
                          ? () => {
                              setActiveSection(tool.id as any);
                              setShowPlans(false);
                            }
                          : undefined
                      }
                    >
                      <tool.icon
                        size={20}
                        className={isActive ? "text-white" : "text-blue-400"}
                      />
                      {tool.label}
                      {isActive && isMode && (
                        <ArrowRight size={18} className="ml-auto text-white" />
                      )}
                    </button>
                  );
                } else {
                  // Other sections
                  const nav = item as SidebarItem;
                  const isLearning = nav.label === "Learning";
                  const isActive =
                    (isLearning && activeSection === "learning") ||
                    (nav.label === "Plans" && activeSection === "plans");
                  return (
                    <button
                      key={nav.label}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-base font-medium transition-all ${
                        isActive
                          ? "bg-blue-700 text-white"
                          : "bg-gray-950 text-gray-200 hover:bg-blue-900/40"
                      }`}
                      onClick={() =>
                        isLearning
                          ? setActiveSection("learning")
                          : nav.label === "Plans"
                          ? setActiveSection("plans")
                          : undefined
                      }
                    >
                      <nav.icon
                        size={20}
                        className={isActive ? "text-white" : "text-blue-400"}
                      />
                      {nav.label}
                      {isActive && (
                        <ArrowRight size={18} className="ml-auto text-white" />
                      )}
                    </button>
                  );
                }
              })}
            </div>
          </div>
        ))}
        <button className="mt-8 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-gray-800 transition-all text-sm font-medium">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row gap-8 p-6 md:p-12">
        {activeSection === "learning" ? (
          <div className="w-full flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center p-8 rounded-2xl bg-gray-900/80 shadow-xl border border-blue-500/20 max-w-md mx-auto">
              <h1 className="text-3xl font-bold mb-4">Learning</h1>
              <p className="text-lg text-blue-300 mb-2">Feature coming soon</p>
              <p className="text-gray-400">
                We are working hard to bring you the best trading education and
                resources. Stay tuned!
              </p>
            </div>
          </div>
        ) : activeSection === "plans" ? (
          <div className="w-full flex flex-col items-center justify-center">
            {/* Billing Toggle */}
            <div className="flex justify-center mb-10">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-6 py-2 rounded-l-full font-semibold text-sm transition ${
                  billing === "monthly"
                    ? "bg-blue-700 text-white"
                    : "bg-gray-800 text-blue-300"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("annual")}
                className={`px-6 py-2 rounded-r-full font-semibold text-sm transition ${
                  billing === "annual"
                    ? "bg-blue-700 text-white"
                    : "bg-gray-800 text-blue-300"
                }`}
              >
                Annual
              </button>
            </div>
            {/* Pricing Cards */}
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full">
              {pricingPlans.map((plan) => {
                const isAnnual = billing === "annual";
                const price = isAnnual ? plan.annualPrice : plan.price;
                const period = isAnnual ? plan.annualPeriod : plan.period;
                return (
                  <div
                    key={plan.name}
                    className={`relative bg-gradient-to-br from-gray-900 via-gray-950 to-blue-900 rounded-3xl shadow-2xl border-2 ${
                      plan.highlight ? "border-blue-400" : "border-blue-500/20"
                    } p-8 flex flex-col items-center w-80 max-w-full mb-8 md:mb-0`}
                    style={{ zIndex: plan.highlight ? 10 : 1 }}
                  >
                    <div
                      className={`absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl opacity-30 ${
                        plan.highlight ? "bg-blue-400" : "bg-blue-700"
                      }`}
                    ></div>
                    {isAnnual && plan.badge && (
                      <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20">
                        {plan.badge}
                      </div>
                    )}
                    <h3 className="text-2xl font-bold mb-2 text-white z-10">
                      {plan.name}
                    </h3>
                    <div className="text-4xl font-extrabold mb-2 text-white z-10">
                      {price}
                      {plan.name !== "Free" && (
                        <span className="text-lg font-medium text-blue-300 ml-1">
                          {isAnnual ? "/yr" : "/mo"}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-blue-300 mb-4 z-10">
                      {period}
                    </div>
                    <ul className="mb-6 space-y-2 z-10">
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-blue-100"
                        >
                          <span className="text-blue-400">✓</span> {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`w-full py-2 rounded-full font-semibold text-lg transition z-10 ${
                        plan.highlight
                          ? "bg-blue-500 text-white hover:bg-blue-600"
                          : "bg-blue-900 text-blue-300 hover:bg-blue-800 border border-blue-400"
                      }`}
                    >
                      {plan.button}
                    </button>
                    {plan.name !== "Free" && (
                      <button className="w-full mt-3 py-2 rounded-full font-semibold text-base transition z-10 bg-gradient-to-r from-blue-600 to-blue-400 text-white hover:from-blue-700 hover:to-blue-500 shadow-lg flex items-center justify-center gap-2">
                        <svg
                          width="20"
                          height="20"
                          fill="none"
                          viewBox="0 0 32 32"
                        >
                          <rect width="32" height="32" rx="16" fill="#635BFF" />
                          <path
                            d="M23.5 10.5h-15a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1Zm-15-1A2 2 0 0 0 6.5 11.5v9a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-15Z"
                            fill="#fff"
                          />
                          <path
                            d="M10.5 16.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm6 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm6 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                            fill="#fff"
                          />
                        </svg>
                        Pay with Stripe
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            {/* Trading Card */}
            <div className="bg-gray-900 rounded-2xl border border-blue-500/20 shadow-xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-2">
                <modeData.icon size={20} className="text-blue-400" />
                <span className="font-semibold text-white">
                  {modeData.label}
                </span>
              </div>
              <p className="text-gray-400 mb-2">{modeData.cardDesc}</p>
              <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4 flex items-center gap-3 mb-4">
                <Info size={18} className="text-blue-400" />
                <div>
                  <span className="font-semibold text-blue-300">
                    Chart Analysis Information
                  </span>
                  <p className="text-blue-200 text-xs mt-1">
                    Our proprietary pattern recognition technology analyzes your
                    trading charts to identify key patterns and trading
                    opportunities. For best results, upload clear images with
                    visible price action and indicators.
                  </p>
                </div>
              </div>
              {/* Chart Upload Area */}
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-blue-500/20 rounded-lg py-10 px-4 bg-gray-950">
                {imageUrl ? (
                  <>
                    <img
                      src={imageUrl}
                      alt="Chart Preview"
                      className="max-h-48 mb-4 rounded shadow-lg border border-blue-500/20"
                    />
                    <span className="text-gray-400 mb-2">{image?.name}</span>
                    <button
                      onClick={removeImage}
                      className="mb-4 px-4 py-1 bg-red-600 hover:bg-red-700 rounded text-white text-xs font-semibold"
                    >
                      Remove
                    </button>
                    {/* Action Buttons and Timeframe Dropdown */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 mb-4 w-full justify-center">
                      <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold shadow"
                      >
                        Analyze Chart
                      </button>
                      <button
                        onClick={removeImage}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-800 rounded text-white font-semibold shadow"
                      >
                        Reset
                      </button>
                      <button
                        onClick={() =>
                          imageUrl && window.open(imageUrl, "_blank")
                        }
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white font-semibold shadow"
                        disabled={!imageUrl}
                      >
                        Download
                      </button>
                      <select
                        className="px-3 py-2 rounded bg-gray-800 border border-blue-500/20 text-white font-semibold"
                        value={calc.timeframe || ""}
                        onChange={(e) =>
                          handleCalcChange("timeframe", e.target.value)
                        }
                      >
                        <option value="">Select Timeframe</option>
                        <option value="1m">1-Min</option>
                        <option value="5m">5-Min</option>
                        <option value="15m">15-Min</option>
                        <option value="1h">1-Hour</option>
                        <option value="4h">4-Hour</option>
                        <option value="1d">1-Day</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload size={40} className="text-blue-400 mb-2" />
                    <span className="text-gray-400 mb-2">
                      Upload Chart Image
                    </span>
                    <span className="text-xs text-gray-500 mb-4">
                      Drag & drop your trading chart screenshot here, or click
                      to browse
                    </span>
                    <label className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white text-sm shadow-lg transition flex items-center gap-2 cursor-pointer">
                      <ImageIcon size={18} /> Select Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                      />
                    </label>
                  </>
                )}
              </div>

              {/* Signal Result Card */}
              {showResult && imageUrl && (
                <div className="bg-gray-900 rounded-2xl border border-green-500/30 shadow-xl p-6 flex flex-col gap-4 mt-4 animate-fade-in">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-green-400 font-bold">
                      Signal Result
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-6 text-sm text-gray-200">
                    {Object.entries(
                      mockSignalResult(activeSection as "swing" | "scalp")
                    ).map(([k, v]) => (
                      <div key={k} className="flex flex-col items-center">
                        <span className="text-xs text-gray-400 uppercase">
                          {k}
                        </span>
                        <span className="font-semibold text-lg">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel: Pre-Trade Setup Calculator */}
            <div className="w-full md:w-96 flex flex-col gap-6">
              <div className="bg-gray-900 rounded-2xl border border-blue-500/20 shadow-xl p-6">
                <div className="flex gap-4 mb-6">
                  <button
                    className={`flex-1 font-semibold pb-2 border-b-2 transition-all ${
                      tab === "setup"
                        ? "text-blue-400 border-blue-400"
                        : "text-gray-400 border-transparent"
                    }`}
                    onClick={() => setTab("setup")}
                  >
                    Trade Setup
                  </button>
                  <button
                    className={`flex-1 font-semibold pb-2 border-b-2 transition-all ${
                      tab === "history"
                        ? "text-blue-400 border-blue-400"
                        : "text-gray-400 border-transparent"
                    }`}
                    onClick={() => setTab("history")}
                  >
                    History
                  </button>
                </div>
                {tab === "setup" && (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm text-gray-400">Risk (%)</label>
                      <input
                        type="number"
                        className="px-3 py-2 rounded bg-gray-800 border border-blue-500/20 text-white"
                        value={calc.risk}
                        onChange={(e) =>
                          handleCalcChange("risk", parseFloat(e.target.value))
                        }
                        min="0.1"
                        step="0.01"
                      />
                      <p className="text-xs text-gray-400">{calc.riskText}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm text-gray-400">
                        Stop Loss (Points)
                      </label>
                      <input
                        type="number"
                        className="px-3 py-2 rounded bg-gray-800 border border-blue-500/20 text-white"
                        value={calc.stop}
                        onChange={(e) =>
                          handleCalcChange("stop", parseFloat(e.target.value))
                        }
                        min="1"
                        step="0.1"
                      />
                      <p className="text-xs text-gray-400">{calc.stopText}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm text-gray-400">
                        Take Profit (Points)
                      </label>
                      <input
                        type="number"
                        className="px-3 py-2 rounded bg-gray-800 border border-blue-500/20 text-white"
                        value={calc.take}
                        onChange={(e) =>
                          handleCalcChange("take", parseFloat(e.target.value))
                        }
                        min="1"
                        step="0.1"
                      />
                      <p className="text-xs text-gray-400">{calc.takeText}</p>
                    </div>
                    <button
                      onClick={handleSubmit}
                      className="mt-4 px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    >
                      Calculate
                    </button>
                  </div>
                )}
                {tab === "history" && (
                  <div className="flex flex-col gap-4">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Trade History
                    </h3>
                    <div className="overflow-y-auto max-h-60">
                      {tradeHistory.map((trade, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-2 rounded-lg text-sm text-gray-200 bg-gray-800/50"
                        >
                          <span>{trade.date}</span>
                          <span>{trade.asset}</span>
                          <span>{trade.type}</span>
                          <span>{trade.entry}</span>
                          <span>{trade.exit}</span>
                          <span>{trade.pnl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};
