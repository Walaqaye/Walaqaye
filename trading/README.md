# Walaqaye Trade — Paper Trading

A TradingView-style chart and a **paper trading** account (no real money). Open `index.html` in a browser.

- **Chart:** candlesticks and volume, timeframes from 1m to 1d, plus SMA 20, EMA 50, Bollinger Bands and RSI 14.
- **Market data:** live from Binance's public market-data API (`data-api.binance.vision`). If that can't be reached, the app switches to **Demo** mode with generated data, and the status in the top-right says so.
- **Trading:** market and limit orders, long or short, with Stop Loss and Take Profit. Entry, SL, TP and limit lines are drawn on the chart.
- **Account:** starts at $10,000. Balance, positions, orders and history are saved in the browser's `localStorage`.

Limitations: no leverage, no fees or slippage, and SL/TP only trigger while the page is open.

Charting library: [TradingView Lightweight Charts](https://github.com/tradingview/lightweight-charts) (Apache-2.0), in `vendor/`.
