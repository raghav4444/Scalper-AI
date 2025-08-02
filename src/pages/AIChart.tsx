import React, { useEffect, useState } from "react";
import ChartView from "../components/ChartView";
import axios from "axios";

interface AIResponse {
  ticker: string;
  analysis: string;
  lstm: {
    trend: string;
    latest: number;
    predicted: number;
  };
  dates: string[];
  close: number[];
}

export default function AIChart() {
  const [chartData, setChartData] = useState<any>(null);
  const [trend, setTrend] = useState("");
  const [prediction, setPrediction] = useState<AIResponse["lstm"] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get<AIResponse>("http://localhost:8000/analyze?ticker=AAPL")
      .then((res) => {
        const data = res.data;
        setTrend(data.analysis);
        setPrediction(data.lstm);
        setChartData({
          labels: data.dates,
          datasets: [
            {
              label: `${data.ticker} Close Price`,
              data: data.close,
              borderColor: "blue",
              backgroundColor: "rgba(0,0,255,0.1)",
              tension: 0.3,
              fill: true,
            },
          ],
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch data", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📊 AI Trading Chart Analyzer</h2>
      {loading ? (
        <p>Loading data...</p>
      ) : (
        <>
          <p className="mb-2">
            <strong>📌 Detected Trend:</strong> {trend}
          </p>
          <p className="mb-4">
            <strong>🔮 LSTM Prediction:</strong> {prediction?.trend} <br />
            (Current: ${prediction?.latest.toFixed(2)} → Predicted: $
            {prediction?.predicted.toFixed(2)})
          </p>
          {chartData && <ChartView chartData={chartData} />}
        </>
      )}
    </div>
  );
}
