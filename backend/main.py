from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ai_model import detect_trend
from ai_model_lstm import lstm_predict
import yfinance as yf

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/analyze")
def analyze_stock(ticker: str = "AAPL"):
    data = yf.download(ticker, period="1mo", interval="1d")
    basic_analysis = detect_trend(data)
    lstm_result = lstm_predict(ticker)

    return {
        "ticker": ticker,
        "analysis": basic_analysis,
        "lstm": lstm_result,
        "close": data['Close'].tolist(),
        "dates": data.index.strftime('%Y-%m-%d').tolist()
    }