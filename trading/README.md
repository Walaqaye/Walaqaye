# Walaqaye Trade — Forex & Gold (Paper Trading)

A TradingView-style chart and a **paper trading** account (no real money) for gold and the major forex pairs. Open `index.html` in a browser.

- **Instruments:** XAU/USD (gold), EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD, USD/CHF, NZD/USD.
- **Chart:** candlesticks, timeframes from 1m to 1d, plus SMA 20, EMA 50, Bollinger Bands and RSI 14.
- **Trading:** sizes in lots (forex 1 lot = 100,000 units, gold 1 lot = 100 oz). Buy at the ask, sell at the bid, with a fixed spread. Market and pending (limit/stop) orders, with Stop Loss and Take Profit. Leverage from 1:10 to 1:500.
- **Account:** starts at $10,000 and shows balance, equity, margin, free margin and margin level. Positions are stopped out when margin level falls below 50%. Negative balance protection is on.
- **Market data:** without an API key the app runs in **Demo** mode with generated prices. With a free [Twelve Data](https://twelvedata.com/pricing) key, entered in the side panel, it loads real candles. The active pair's price refreshes every 20 seconds and the other pairs every 3 minutes, to stay within the free plan (8 requests/minute, 800/day).

Limitations:
- Real prices update only every 20 seconds, not every tick.
- The free plan's daily limit covers only a few hours of polling.
- The spread is fixed. There are no swaps or commissions.
- SL/TP only trigger while the page is open.

Charting library: [TradingView Lightweight Charts](https://github.com/tradingview/lightweight-charts) (Apache-2.0), in `vendor/`.
