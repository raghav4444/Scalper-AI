import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { Signals } from "./components/Signals";
import { LoginModal } from "./components/LoginModal";
import MarketsPage from "./pages/MarketsPage";
import { Brokers } from "./components/Brokers";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard setActiveTab={setActiveTab} />;
      case "markets":
        return <MarketsPage />;
      case "signals":
        return <Signals />;
      case "brokers":
        return <Brokers />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-6xl font-bold text-white mb-4">
                Scalper
                <span className="text-blue-400 ml-2">AI</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Advanced AI-Powered Trading Platform
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full glow-blue"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl">
              <div className="bg-gray-900 p-6 rounded-lg border border-blue-500/20 glow-card">
                <h3 className="text-xl font-semibold text-blue-400 mb-3">
                  AI Trading Signals
                </h3>
                <p className="text-gray-300">
                  Get real-time trading signals powered by advanced AI
                  algorithms
                </p>
              </div>
              <div className="bg-gray-900 p-6 rounded-lg border border-blue-500/20 glow-card">
                <h3 className="text-xl font-semibold text-blue-400 mb-3">
                  Trading Learning
                </h3>
                <p className="text-gray-300">
                  Learn to trade with our comprehensive trading education
                </p>
              </div>
              <div className="bg-gray-900 p-6 rounded-lg border border-blue-500/20 glow-card">
                <h3 className="text-xl font-semibold text-blue-400 mb-3">
                  Market Analysis
                </h3>
                <p className="text-gray-300">
                  Deep market insights and trend analysis for better decisions
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 glow-blue-button"
            >
              Start Trading Now
            </button>
          </div>
        </div>
        {showLoginModal && (
          <LoginModal
            onClose={() => setShowLoginModal(false)}
            onLogin={handleLogin}
          />
        )}
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {renderContent()}
    </div>
  );
}

export default App;
