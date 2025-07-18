import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Zap,
  User,
  Menu,
  X,
  Briefcase,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "markets", label: "Markets", icon: TrendingUp },
    { id: "signals", label: "Signals", icon: Zap },
    { id: "brokers", label: "Brokers", icon: Briefcase },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-gray-900 border-b border-blue-500/20 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Scalper<span className="text-blue-400 ml-1">AI</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-4 lg:space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === item.id
                      ? "text-blue-400 bg-blue-500/10 border border-blue-500/30"
                      : "text-gray-300 hover:text-blue-400 hover:bg-blue-500/5"
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop User Info */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User size={20} className="text-gray-400" />
              <span className="text-sm text-gray-300 hidden lg:inline">
                John Doe
              </span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-700 bg-gray-900">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-all duration-200 ${
                      activeTab === item.id
                        ? "text-blue-400 bg-blue-500/10 border border-blue-500/30"
                        : "text-gray-300 hover:text-blue-400 hover:bg-blue-500/5"
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Mobile User Info */}
              <div className="flex items-center space-x-3 px-3 py-3 border-t border-gray-700 mt-3">
                <User size={20} className="text-gray-400" />
                <span className="text-sm text-gray-300">John Doe</span>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-700">
              {/* Assuming user and signOut are defined elsewhere or will be added */}
              {/* For now, keeping the structure as is, but this will cause a linter error */}
              {/* <div className="space-y-2">
                <button
                  onClick={() => {
                    signOut();
                    navigate("/login");
                  }}
                  className="text-error-500 w-full text-left px-4 py-2 hover:bg-gray-700 rounded"
                >
                  Sign Out
                </button>
              </div> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
