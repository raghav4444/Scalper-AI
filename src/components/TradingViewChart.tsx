import React, { useEffect, useRef, useState, useCallback } from "react";
import { createChart, ColorType } from "lightweight-charts";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Maximize2,
  Volume2,
  RotateCcw,
} from "lucide-react";
import { tradingViewService, ChartData } from "../services/tradingViewService";

// Remove unused types
// Removed: interface CandlestickData, interface LineData

interface TradingViewChartProps {
  symbol: string;
  timeframe?: string;
  height?: number;
}

interface TechnicalIndicator {
  id: string;
  name: string;
  enabled: boolean;
  color: string;
  data: any[]; // allow any[]
}

export const TradingViewChart: React.FC<TradingViewChartProps> = ({
  symbol,
  timeframe = "1H",
  height = 500,
}) => {
  // Suppress linter for 'any' usage on refs (required for lightweight-charts API)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chartContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chartRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const candlestickSeriesRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const volumeSeriesRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const indicatorSeriesRef = useRef<any[]>([]);

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [priceChange, setPriceChange] = useState(0);
  const [selectedTimeframe, setSelectedTimeframe] = useState(timeframe);
  const [chartType, setChartType] = useState<"candlestick" | "line" | "area">(
    "candlestick"
  );
  const [showVolume, setShowVolume] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Technical Indicators
  const [indicators, setIndicators] = useState<TechnicalIndicator[]>([
    { id: "sma20", name: "SMA 20", enabled: false, color: "#ff6b6b", data: [] },
    { id: "sma50", name: "SMA 50", enabled: false, color: "#4ecdc4", data: [] },
    { id: "ema12", name: "EMA 12", enabled: false, color: "#45b7d1", data: [] },
    { id: "ema26", name: "EMA 26", enabled: false, color: "#f9ca24", data: [] },
  ]);

  const timeframes = ["1M", "5M", "15M", "1H", "4H", "1D", "1W"];

  // Calculate technical indicators
  const calculateSMA = useCallback((data: ChartData[], period: number) => {
    const result: any[] = [];
    for (let i = period - 1; i < data.length; i++) {
      const sum = data
        .slice(i - period + 1, i + 1)
        .reduce((acc, item) => acc + item.close, 0);
      result.push({
        time: (data[i].time / 1000) as any,
        value: sum / period,
      });
    }
    return result;
  }, []);

  const calculateEMA = useCallback((data: ChartData[], period: number) => {
    const result: any[] = [];
    const multiplier = 2 / (period + 1);
    let ema = data[0]?.close || 0;

    data.forEach((item, index) => {
      if (index === 0) {
        ema = item.close;
      } else {
        ema = item.close * multiplier + ema * (1 - multiplier);
      }
      result.push({
        time: (item.time / 1000) as any,
        value: ema,
      });
    });
    return result;
  }, []);

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current) return;

    try {
      const chart = createChart(chartContainerRef.current, {
        width: chartContainerRef.current.clientWidth,
        height: height,
        layout: {
          background: { type: ColorType.Solid, color: "#0a0a0a" },
          textColor: "#d1d5db",
        },
        grid: {
          vertLines: { color: showGrid ? "#374151" : "transparent" },
          horzLines: { color: showGrid ? "#374151" : "transparent" },
        },
        crosshair: {
          mode: 1,
          vertLine: {
            color: "#00d4ff",
            width: 1,
            style: 2,
          },
          horzLine: {
            color: "#00d4ff",
            width: 1,
            style: 2,
          },
        },
        rightPriceScale: {
          borderColor: "#485563",
          textColor: "#d1d5db",
        },
        timeScale: {
          borderColor: "#485563",
          timeVisible: true,
          secondsVisible: false,
        },
        handleScroll: {
          mouseWheel: true,
          pressedMouseMove: true,
        },
        handleScale: {
          axisPressedMouseMove: true,
          mouseWheel: true,
          pinch: true,
        },
      });

      chartRef.current = chart;

      // Add candlestick series
      if (chart.addCandlestickSeries) {
        const candlestickSeries = chart.addCandlestickSeries({
          upColor: "#10b981",
          downColor: "#ef4444",
          borderDownColor: "#ef4444",
          borderUpColor: "#10b981",
          wickDownColor: "#ef4444",
          wickUpColor: "#10b981",
        });
        candlestickSeriesRef.current = candlestickSeries;
      }

      // Add volume series
      if (showVolume && chart.addHistogramSeries) {
        const volumeSeries = chart.addHistogramSeries({
          color: "#26a69a",
          priceFormat: {
            type: "volume",
          },
          priceScaleId: "",
          scaleMargins: {
            top: 0.8,
            bottom: 0,
          },
        });
        volumeSeriesRef.current = volumeSeries;
      }
    } catch (error) {
      console.error("Error creating chart:", error);
    }

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (chartRef.current) {
        try {
          chartRef.current.remove();
        } catch (error) {
          console.error("Error removing chart:", error);
        }
      }
    };
  }, [height, showVolume, showGrid]);

  // Load and update chart data
  useEffect(() => {
    const loadData = () => {
      try {
        const data = tradingViewService.generateChartData(
          symbol,
          selectedTimeframe,
          200
        );
        setChartData(data);

        if (data.length > 0) {
          const latest = data[data.length - 1];
          const previous = data[data.length - 2];
          setCurrentPrice(latest.close);
          setPriceChange(
            ((latest.close - previous.close) / previous.close) * 100
          );

          // Update chart series
          if (
            candlestickSeriesRef.current &&
            candlestickSeriesRef.current.setData
          ) {
            const candlestickData = data.map((item) => ({
              time: Math.floor(item.time / 1000),
              open: item.open,
              high: item.high,
              low: item.low,
              close: item.close,
            }));
            candlestickSeriesRef.current.setData(candlestickData);
          }

          if (
            volumeSeriesRef.current &&
            volumeSeriesRef.current.setData &&
            showVolume
          ) {
            const volumeData = data.map((item) => ({
              time: Math.floor(item.time / 1000),
              value: item.volume,
              color: item.close > item.open ? "#10b981" : "#ef4444",
            }));
            volumeSeriesRef.current.setData(volumeData);
          }

          // Calculate and update indicators
          setIndicators((prev) =>
            prev.map((indicator) => {
              let newData: any[] = [];

              switch (indicator.id) {
                case "sma20":
                  newData = calculateSMA(data, 20);
                  break;
                case "sma50":
                  newData = calculateSMA(data, 50);
                  break;
                case "ema12":
                  newData = calculateEMA(data, 12);
                  break;
                case "ema26":
                  newData = calculateEMA(data, 26);
                  break;
              }

              return { ...indicator, data: newData };
            })
          );
        }
      } catch (error) {
        console.error("Error loading chart data:", error);
      }
    };

    loadData();
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, [symbol, selectedTimeframe, calculateSMA, calculateEMA, showVolume]);

  useEffect(() => {
    console.log("TradingViewChart chartData:", chartData);
  }, [chartData]);

  // Update indicator lines on chart
  useEffect(() => {
    if (!chartRef.current) return;

    try {
      // Clear existing indicator series first
      indicatorSeriesRef.current.forEach((series) => {
        if (chartRef.current && series) {
          try {
            chartRef.current.removeSeries(series);
          } catch (e) {
            console.warn("Could not remove series:", e);
          }
        }
      });
      indicatorSeriesRef.current = [];

      const chart = chartRef.current;

      indicators.forEach((indicator) => {
        if (
          indicator.enabled &&
          indicator.data.length > 0 &&
          chart.addLineSeries
        ) {
          try {
            const lineSeries = chart.addLineSeries({
              color: indicator.color,
              lineWidth: 2,
            });
            lineSeries.setData(indicator.data);
            indicatorSeriesRef.current.push(lineSeries);
          } catch (error) {
            console.warn("Could not add indicator series:", error);
          }
        }
      });
    } catch (error) {
      console.error("Error updating indicators:", error);
    }
  }, [indicators]);

  const resetChart = () => {
    try {
      if (chartRef.current && chartRef.current.timeScale) {
        chartRef.current.timeScale().fitContent();
      }
    } catch (error) {
      console.warn("Could not reset chart:", error);
    }
  };

  const toggleIndicator = (indicatorId: string) => {
    setIndicators((prev) =>
      prev.map((indicator) =>
        indicator.id === indicatorId
          ? { ...indicator, enabled: !indicator.enabled }
          : indicator
      )
    );
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div
      className={`bg-gray-900 rounded-lg border-2 border-red-500 border-dashed border-blue-500/20 glow-card ${
        isFullscreen ? "fixed inset-0 z-50 m-4" : ""
      }`}
      style={{ background: "#111827" }}
    >
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 border-b border-gray-700">
        <div className="flex items-center space-x-4 mb-4 sm:mb-0">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              {symbol}
            </h3>
            <div className="flex items-center space-x-4">
              <span className="text-xl sm:text-2xl font-bold text-white">
                $
                {currentPrice.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <div className="flex items-center">
                {priceChange > 0 ? (
                  <TrendingUp size={20} className="text-green-400 mr-1" />
                ) : (
                  <TrendingDown size={20} className="text-red-400 mr-1" />
                )}
                <span
                  className={`text-sm ${
                    priceChange > 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {priceChange > 0 ? "+" : ""}
                  {priceChange.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={resetChart}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors"
            title="Reset Zoom"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded transition-colors ${
              showGrid
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
            title="Toggle Grid"
          >
            <BarChart3 size={16} />
          </button>

          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`p-2 rounded transition-colors ${
              showVolume
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
            title="Toggle Volume"
          >
            <Volume2 size={16} />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors"
            title="Fullscreen"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      {/* Timeframe and Indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b border-gray-700 space-y-4 sm:space-y-0">
        <div className="flex flex-wrap gap-2">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-3 py-1 rounded text-sm transition-all duration-200 ${
                selectedTimeframe === tf
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {indicators.map((indicator) => (
            <button
              key={indicator.id}
              onClick={() => toggleIndicator(indicator.id)}
              className={`px-3 py-1 rounded text-sm transition-all duration-200 flex items-center space-x-1 ${
                indicator.enabled
                  ? "text-white border border-blue-500"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
              style={{
                backgroundColor: indicator.enabled
                  ? `${indicator.color}20`
                  : undefined,
                borderColor: indicator.enabled ? indicator.color : undefined,
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: indicator.color }}
              />
              <span>{indicator.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative">
        <div
          ref={chartContainerRef}
          className="w-full"
          style={{
            height: isFullscreen ? "calc(100vh - 200px)" : `${height}px`,
            minHeight: 300,
          }}
        ></div>
        {chartData.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No chart data available.</p>
            </div>
          </div>
        )}
      </div>

      {/* Chart Footer with OHLCV */}
      <div className="p-4 border-t border-gray-700">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm">
          {chartData.length > 0 && (
            <>
              <div>
                <p className="text-gray-400">Open</p>
                <p className="text-white font-medium">
                  ${chartData[chartData.length - 1]?.open.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-400">High</p>
                <p className="text-green-400 font-medium">
                  ${chartData[chartData.length - 1]?.high.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-400">Low</p>
                <p className="text-red-400 font-medium">
                  ${chartData[chartData.length - 1]?.low.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-400">Close</p>
                <p className="text-white font-medium">
                  ${chartData[chartData.length - 1]?.close.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-400">Volume</p>
                <p className="text-blue-400 font-medium">
                  {(chartData[chartData.length - 1]?.volume / 1000000).toFixed(
                    2
                  )}
                  M
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
