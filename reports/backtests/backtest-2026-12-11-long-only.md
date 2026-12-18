# Backtest — 2026-12-11

Period **2023-12-12 → 2026-12-11** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 52.78%, CAGR 15.24%, max DD 19%, Sharpe 0.686.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 58.19% | 16.59% | 24.46% | 0.758 | 50% | 1.226 | 342 | — |
| Momentum — 12-1 Factor (momentum) | 73.43% | 20.23% | 28.94% | 0.692 | 47.4% | 1.43 | 78 | — |
| Owl — Mean Reversion (owl) | 48.74% | 14.21% | 25.09% | 0.623 | 49.6% | 1.173 | 413 | — |
| Bollinger — Band Reversion (bb) | 18.71% | 5.91% | 19.4% | 0.173 | 43.7% | 1.1 | 373 | — |
| MACD — Momentum Cross (macd) | 15.25% | 4.87% | 30.49% | 0.107 | 48.1% | 1.089 | 160 | — |
| Fox — Contrarian (fox) | 9.82% | 3.18% | 23.91% | 0.011 | 44.8% | 1.043 | 355 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -14.94% | -5.27% | 33.7% | -0.538 | 40.4% | 0.906 | 213 | — |
| Bull — Golden Cross (bull) | -18.37% | -6.57% | 23.27% | -0.705 | 41.3% | 0.772 | 80 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.46% (> 20%)
- [HIGH] 28 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 28.94% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**owl**
- [HIGH] max drawdown 25.09% (> 20%)
- [MEDIUM] CAGR 14.21% below buy-and-hold 15.24%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**bb**
- [MEDIUM] Sharpe 0.173 (< 0.5)
- [MEDIUM] CAGR 5.91% below buy-and-hold 15.24%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.107 (< 0.5)
- [HIGH] max drawdown 30.49% (> 20%)
- [MEDIUM] CAGR 4.87% below buy-and-hold 15.24%
- [MEDIUM] 15 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.011 (< 0.5)
- [HIGH] max drawdown 23.91% (> 20%)
- [MEDIUM] CAGR 3.18% below buy-and-hold 15.24%
- [HIGH] 37 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.24%

**hawk**
- [HIGH] profit factor 0.906 < 1: loses money after costs
- [HIGH] Sharpe -0.538 (< 0.5)
- [HIGH] max drawdown 33.7% (> 20%)
- [MEDIUM] CAGR -5.27% below buy-and-hold 15.24%
- [HIGH] 19 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.772 < 1: loses money after costs
- [HIGH] Sharpe -0.705 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -6.57% below buy-and-hold 15.24%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: take_profit 73, max_hold 97, stop_loss 121, stop_loss_gap 28, take_profit_gap 22, eop 1
- momentum: take_profit_gap 6, stop_loss 21, take_profit 15, stop_loss_gap 16, max_hold 17, eop 3
- owl: take_profit_gap 33, max_hold 119, take_profit 87, stop_loss 146, stop_loss_gap 25, eop 3
- bb: take_profit_gap 16, max_hold 82, stop_loss 161, take_profit 80, stop_loss_gap 31, eop 3
- macd: stop_loss_gap 15, max_hold 57, stop_loss 55, take_profit_gap 7, take_profit 25, eop 1
- fox: take_profit 80, stop_loss_gap 37, stop_loss 139, max_hold 81, take_profit_gap 17, eop 1
- bear: 
- hawk: take_profit 29, stop_loss 91, max_hold 65, take_profit_gap 7, stop_loss_gap 19, eop 2
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 2

