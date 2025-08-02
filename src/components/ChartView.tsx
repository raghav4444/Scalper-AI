import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

interface Props {
  chartData: any;
}

export default function ChartView({ chartData }: Props) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <Line data={chartData} />
    </div>
  );
}
