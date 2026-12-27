# Backtest — 2026-12-21

Period **2023-12-22 → 2026-12-21** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 54.37%, CAGR 15.68%, max DD 19%, Sharpe 0.717.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 60.24% | 17.14% | 24.56% | 0.785 | 49.7% | 1.236 | 346 | — |
| Owl — Mean Reversion (owl) | 50.53% | 14.71% | 27.58% | 0.645 | 49.6% | 1.179 | 417 | — |
| Momentum — 12-1 Factor (momentum) | 58.62% | 16.74% | 29.58% | 0.575 | 46.3% | 1.362 | 80 | — |
| MACD — Momentum Cross (macd) | 30.6% | 9.37% | 30.76% | 0.381 | 49.7% | 1.172 | 161 | — |
| Bollinger — Band Reversion (bb) | 16.75% | 5.33% | 22.04% | 0.134 | 43.2% | 1.091 | 375 | — |
| Fox — Contrarian (fox) | 12.92% | 4.16% | 24.15% | 0.07 | 45.3% | 1.056 | 364 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -11.91% | -4.17% | 23.98% | -0.526 | 43.2% | 0.856 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -15.14% | -5.36% | 32.95% | -0.547 | 39% | 0.908 | 218 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.56% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.58% (> 20%)
- [MEDIUM] CAGR 14.71% below buy-and-hold 15.68%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 29.58% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.381 (< 0.5)
- [HIGH] max drawdown 30.76% (> 20%)
- [MEDIUM] CAGR 9.37% below buy-and-hold 15.68%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.134 (< 0.5)
- [HIGH] max drawdown 22.04% (> 20%)
- [MEDIUM] CAGR 5.33% below buy-and-hold 15.68%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.07 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 4.16% below buy-and-hold 15.68%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.68%

**bull**
- [HIGH] profit factor 0.856 < 1: loses money after costs
- [HIGH] Sharpe -0.526 (< 0.5)
- [HIGH] max drawdown 23.98% (> 20%)
- [MEDIUM] CAGR -4.17% below buy-and-hold 15.68%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.908 < 1: loses money after costs
- [HIGH] Sharpe -0.547 (< 0.5)
- [HIGH] max drawdown 32.95% (> 20%)
- [MEDIUM] CAGR -5.36% below buy-and-hold 15.68%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 122, take_profit 74, stop_loss_gap 29, take_profit_gap 22, eop 3
- owl: max_hold 117, take_profit 88, take_profit_gap 33, stop_loss 150, stop_loss_gap 25, eop 4
- momentum: take_profit 15, stop_loss 24, take_profit_gap 5, max_hold 17, stop_loss_gap 16, eop 3
- macd: take_profit 28, stop_loss 56, take_profit_gap 6, max_hold 55, stop_loss_gap 13, eop 3
- bb: stop_loss 166, max_hold 79, take_profit 81, take_profit_gap 15, stop_loss_gap 31, eop 3
- fox: stop_loss_gap 38, stop_loss 141, max_hold 81, take_profit 81, take_profit_gap 19, eop 4
- bear: 
- bull: stop_loss 39, stop_loss_gap 6, take_profit_gap 2, max_hold 24, take_profit 7, eop 3
- hawk: stop_loss 97, take_profit 34, stop_loss_gap 21, take_profit_gap 7, max_hold 58, eop 1

