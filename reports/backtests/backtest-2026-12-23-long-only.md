# Backtest — 2026-12-23

Period **2023-12-24 → 2026-12-23** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 54.92%, CAGR 15.82%, max DD 19%, Sharpe 0.717.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 57.59% | 16.49% | 24.87% | 0.747 | 49.9% | 1.228 | 347 | — |
| Owl — Mean Reversion (owl) | 49.27% | 14.39% | 27.66% | 0.629 | 49.8% | 1.176 | 416 | — |
| Momentum — 12-1 Factor (momentum) | 63.55% | 17.95% | 29.48% | 0.616 | 46.3% | 1.39 | 80 | — |
| MACD — Momentum Cross (macd) | 30.88% | 9.45% | 30.76% | 0.386 | 49.7% | 1.174 | 161 | — |
| Bollinger — Band Reversion (bb) | 17.42% | 5.54% | 22.04% | 0.148 | 43.2% | 1.095 | 375 | — |
| Fox — Contrarian (fox) | 13.11% | 4.22% | 24.15% | 0.073 | 45.3% | 1.057 | 364 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -10.99% | -3.83% | 23.98% | -0.501 | 43.2% | 0.867 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -16.18% | -5.75% | 32.72% | -0.576 | 39.4% | 0.898 | 218 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.87% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 14.39% below buy-and-hold 15.82%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 29.48% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.386 (< 0.5)
- [HIGH] max drawdown 30.76% (> 20%)
- [MEDIUM] CAGR 9.45% below buy-and-hold 15.82%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.148 (< 0.5)
- [HIGH] max drawdown 22.04% (> 20%)
- [MEDIUM] CAGR 5.54% below buy-and-hold 15.82%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.073 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 4.22% below buy-and-hold 15.82%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.82%

**bull**
- [HIGH] profit factor 0.867 < 1: loses money after costs
- [HIGH] Sharpe -0.501 (< 0.5)
- [HIGH] max drawdown 23.98% (> 20%)
- [MEDIUM] CAGR -3.83% below buy-and-hold 15.82%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.898 < 1: loses money after costs
- [HIGH] Sharpe -0.576 (< 0.5)
- [HIGH] max drawdown 32.72% (> 20%)
- [MEDIUM] CAGR -5.75% below buy-and-hold 15.82%
- [HIGH] 22 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 122, take_profit 74, stop_loss_gap 29, take_profit_gap 22, eop 4
- owl: take_profit 89, take_profit_gap 33, max_hold 116, stop_loss 150, stop_loss_gap 25, eop 3
- momentum: take_profit 15, stop_loss 24, stop_loss_gap 16, take_profit_gap 5, max_hold 17, eop 3
- macd: take_profit 28, stop_loss 56, take_profit_gap 6, max_hold 55, stop_loss_gap 13, eop 3
- bb: stop_loss 166, max_hold 79, take_profit 82, take_profit_gap 16, stop_loss_gap 31, eop 1
- fox: stop_loss_gap 38, stop_loss 142, max_hold 81, take_profit 81, take_profit_gap 19, eop 3
- bear: 
- bull: stop_loss 39, stop_loss_gap 6, take_profit_gap 2, max_hold 25, take_profit 7, eop 2
- hawk: stop_loss 95, stop_loss_gap 22, take_profit_gap 8, take_profit 32, max_hold 60, eop 1

