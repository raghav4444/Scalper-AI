import yfinance as yf
import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

def prepare_lstm_data(series, window_size=10):
    x, y = [], []
    for i in range(len(series) - window_size):
        x.append(series[i:i + window_size])
        y.append(series[i + window_size])
    return np.array(x), np.array(y)

def lstm_predict(ticker="AAPL"):
    df = yf.download(ticker, period="6mo", interval="1d")
    close = df['Close'].values.reshape(-1, 1)

    scaler = MinMaxScaler()
    scaled = scaler.fit_transform(close)

    x, y = prepare_lstm_data(scaled)

    model = Sequential([
        LSTM(50, return_sequences=False, input_shape=(x.shape[1], 1)),
        Dense(1)
    ])
    model.compile(loss='mean_squared_error', optimizer='adam')
    model.fit(x, y, epochs=10, batch_size=16, verbose=0)

    prediction = model.predict(scaled[-10:].reshape(1, -1, 1))
    predicted_price = scaler.inverse_transform(prediction)[0][0]

    return {
        "latest": float(close[-1]),
        "predicted": float(predicted_price),
        "diff": float(predicted_price - close[-1]),
        "trend": "📈 Up" if predicted_price > close[-1] else "📉 Down"
    }