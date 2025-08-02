import pandas as pd
import numpy as np

def detect_trend(data: pd.DataFrame):
    recent = data.tail(10)['Close']
    trend = np.polyfit(range(len(recent)), recent, 1)[0]
    if trend > 0:
        return "📈 Bullish Trend Detected"
    elif trend < 0:
        return "📉 Bearish Trend Detected"
    else:
        return "🔁 Sideways Trend"