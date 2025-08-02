import React from "react";
import { Hero } from "./Hero";
import { Testimonials } from "./Testimonials";
import {
  Upload,
  BarChart2,
  TrendingUp,
  ShieldCheck,
  BookOpen,
  Activity,
  UserCircle,
} from "lucide-react";

const howItWorks = [
  {
    icon: <Upload className="w-8 h-8 text-blue-400" />,
    title: "Upload",
    desc: "Upload your chart or connect your favorite trading platform for instant access to analytics.",
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-blue-400" />,
    title: "AI Analysis",
    desc: "Our AI scans for proven patterns and key support/resistance levels in seconds.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-blue-400" />,
    title: "Trade Plan",
    desc: "Get actionable entries, exits, and risk management suggestions tailored to your style.",
  },
];

const features = [
  {
    icon: <BarChart2 className="w-8 h-8 text-blue-400" />,
    title: "AI Trade Analysis",
    desc: "Get detailed trade reviews with our AI that analyzes your chart patterns and trading decisions.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-blue-400" />,
    title: "Swing Trading Analysis",
    desc: "Identify optimal entry and exit points with our AI-powered swing trading pattern recognition.",
  },
  {
    icon: <Activity className="w-8 h-8 text-blue-400" />,
    title: "Scalp Trading Analysis",
    desc: "Discover short-term opportunities with lightning-fast AI analysis for scalp traders.",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-blue-400" />,
    title: "Price Action Analysis",
    desc: "Understand key support, resistance levels and market structure with AI-driven insights.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
    title: "Risk Management",
    desc: "Optimize your position sizes and see potential returns based on AI-calculated risk profiles.",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-blue-400" />,
    title: "Trade Journaling",
    desc: "Track your trading progress with our comprehensive journaling system to improve consistency.",
  },
];

const faqs = [
  {
    question: "What is SnapTrader AI?",
    answer:
      "SnapTrader AI is an advanced trading analytics platform that uses AI to help traders make smarter, data-driven decisions.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes, your data is encrypted and never shared with third parties. Security and privacy are our top priorities.",
  },
  {
    question: "Can I connect multiple exchanges?",
    answer:
      "Absolutely! You can connect multiple trading accounts and manage them all from one dashboard.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, we offer a free trial so you can experience all features before subscribing.",
  },
];

const team = [
  {
    name: "Priya Sharma",
    role: "Founder & CEO",
    avatar: <UserCircle className="w-12 h-12 text-blue-400" />,
    bio: "10+ years in fintech, passionate about democratizing trading analytics.",
  },
  {
    name: "Rahul Mehta",
    role: "Lead Engineer",
    avatar: <UserCircle className="w-12 h-12 text-blue-400" />,
    bio: "Full-stack developer and AI enthusiast, building robust trading tools.",
  },
  {
    name: "Sara Lee",
    role: "Product Designer",
    avatar: <UserCircle className="w-12 h-12 text-blue-400" />,
    bio: "Designs intuitive, beautiful interfaces for traders of all levels.",
  },
];

export const Dashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({
  setActiveTab,
}) => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  // Mobile detection for performance optimization
  const isMobile = React.useMemo(() => {
    return (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth <= 768
    );
  }, []);

  return (
    <div
      className={`min-h-screen text-white ${
        isMobile ? "bg-black" : "bg-gradient-to-b from-blue-900/60 to-gray-950"
      }`}
    >
      <Hero setActiveTab={setActiveTab} />

      {/* Powerful Features */}
      <section className="py-20 border-t border-b border-blue-500/10">
        <h2 className="text-4xl font-bold text-center mb-3">
          Powerful Features
        </h2>
        <p className="text-lg text-gray-400 text-center mb-12">
          Everything you need for data-driven trading success
        </p>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto px-4">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-gray-800 rounded-2xl shadow-xl border border-blue-500/20 p-4 md:p-8 flex flex-col items-center ${
                isMobile
                  ? ""
                  : "transition-transform duration-300 ease-out hover:scale-105 hover:shadow-2xl animate-fade-in"
              }`}
              style={
                isMobile
                  ? {}
                  : { animationDelay: `${i * 80}ms`, perspective: "800px" }
              }
            >
              <div className="mb-2 md:mb-4 transition-colors duration-300 group-hover:text-blue-300">
                {feature.icon}
              </div>
              <h3 className="text-sm md:text-lg font-semibold mb-1 md:mb-2 text-white transition-colors duration-300 group-hover:text-blue-300 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-center text-xs md:text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-3">How It Works</h2>
        <p className="text-lg text-gray-400 text-center mb-12">
          Three simple steps to better trades
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 px-4">
          {howItWorks.map((step, i) => (
            <div
              key={step.title}
              className={`relative ${
                isMobile
                  ? "bg-gray-900"
                  : "bg-gradient-to-br from-gray-900 via-gray-950 to-blue-900"
              } rounded-2xl md:rounded-3xl shadow-2xl border-2 p-4 md:p-10 flex flex-col items-center w-full max-w-full mb-4 md:mb-0 ${
                isMobile
                  ? ""
                  : "animate-fade-in transition-transform duration-300 ease-out hover:scale-105 hover:shadow-2xl"
              } ${i === 1 ? "border-blue-400 z-10" : "border-blue-500/20"}`}
              style={isMobile ? {} : { animationDelay: `${i * 100}ms` }}
            >
              {!isMobile && (
                <div
                  className={`absolute -top-3 md:-top-6 left-1/2 -translate-x-1/2 w-16 h-16 md:w-32 md:h-32 rounded-full blur-2xl opacity-30 ${
                    i === 1 ? "bg-blue-400" : "bg-blue-700"
                  }`}
                ></div>
              )}
              <div className="mb-3 md:mb-6 z-10">{step.icon}</div>
              <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-white z-10 text-center">
                {step.title}
              </h3>
              <p className="text-blue-200 text-center text-xs md:text-base z-10">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <section className="py-20 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-3">FAQ</h2>
        <p className="text-lg text-gray-400 text-center mb-10">
          Frequently Asked Questions
        </p>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={faq.question}
              className={`bg-gray-900 rounded-xl border border-blue-500/20 shadow-md ${
                isMobile ? "" : "animate-fade-in"
              }`}
              style={isMobile ? {} : { animationDelay: `${idx * 60}ms` }}
            >
              <button
                className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span className="font-semibold text-white">{faq.question}</span>
                <span
                  className={`ml-4 transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-gray-400 text-sm animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-3">About Us</h2>
        <p className="text-lg text-gray-400 text-center mb-10 max-w-2xl mx-auto">
          Our mission is to empower every trader with world-class analytics,
          actionable insights, and a seamless trading experience. We believe in
          transparency, security, and innovation for all.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 px-4">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`bg-gray-800 rounded-2xl shadow-xl border border-blue-500/20 p-4 md:p-8 flex flex-col items-center w-full ${
                isMobile
                  ? ""
                  : "transition-transform duration-300 ease-out hover:scale-105 hover:shadow-2xl animate-fade-in"
              }`}
              style={
                isMobile
                  ? {}
                  : { animationDelay: `${i * 80}ms`, perspective: "800px" }
              }
            >
              {member.avatar}
              <h3 className="text-sm md:text-lg font-semibold mt-2 md:mt-3 mb-1 text-white text-center">
                {member.name}
              </h3>
              <span className="text-blue-400 text-xs md:text-sm mb-1 md:mb-2 text-center">
                {member.role}
              </span>
              <p className="text-gray-400 text-center text-xs md:text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
