# Backtest — 2026-12-04

Period **2023-12-05 → 2026-12-04** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 59.93%, CAGR 17.02%, max DD 19%, Sharpe 0.79.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 61.09% | 17.3% | 24.4% | 0.796 | 50% | 1.24 | 340 | — |
| Owl — Mean Reversion (owl) | 54.99% | 15.79% | 22.38% | 0.71 | 50.4% | 1.197 | 411 | — |
| Momentum — 12-1 Factor (momentum) | 70.72% | 19.6% | 28.89% | 0.672 | 50% | 1.452 | 76 | — |
| Bollinger — Band Reversion (bb) | 23.47% | 7.31% | 18.72% | 0.268 | 44.1% | 1.124 | 370 | — |
| MACD — Momentum Cross (macd) | 17.99% | 5.69% | 28.61% | 0.158 | 47.5% | 1.108 | 160 | — |
| Fox — Contrarian (fox) | 14.24% | 4.56% | 24.77% | 0.092 | 45.5% | 1.062 | 352 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -8.41% | -2.9% | 24.1% | -0.432 | 43.2% | 0.905 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -23.63% | -8.63% | 34.77% | -0.811 | 39.1% | 0.842 | 215 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.4% (> 20%)
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 22.38% (> 20%)
- [MEDIUM] CAGR 15.79% below buy-and-hold 17.02%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 28.89% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**bb**
- [MEDIUM] Sharpe 0.268 (< 0.5)
- [MEDIUM] CAGR 7.31% below buy-and-hold 17.02%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.158 (< 0.5)
- [HIGH] max drawdown 28.61% (> 20%)
- [MEDIUM] CAGR 5.69% below buy-and-hold 17.02%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.092 (< 0.5)
- [HIGH] max drawdown 24.77% (> 20%)
- [MEDIUM] CAGR 4.56% below buy-and-hold 17.02%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 17.02%

**bull**
- [HIGH] profit factor 0.905 < 1: loses money after costs
- [HIGH] Sharpe -0.432 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -2.9% below buy-and-hold 17.02%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.842 < 1: loses money after costs
- [HIGH] Sharpe -0.811 (< 0.5)
- [HIGH] max drawdown 34.77% (> 20%)
- [MEDIUM] CAGR -8.63% below buy-and-hold 17.02%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- rsi: max_hold 96, take_profit 73, stop_loss 120, stop_loss_gap 27, take_profit_gap 22, eop 2
- owl: take_profit 89, stop_loss_gap 25, max_hold 118, take_profit_gap 33, stop_loss 145, eop 1
- momentum: take_profit 14, take_profit_gap 6, stop_loss 20, max_hold 17, stop_loss_gap 16, eop 3
- bb: max_hold 83, take_profit_gap 16, stop_loss 160, take_profit 80, stop_loss_gap 31
- macd: stop_loss 55, take_profit 27, take_profit_gap 6, max_hold 55, stop_loss_gap 14, eop 3
- fox: take_profit 81, stop_loss_gap 36, stop_loss 137, max_hold 80, take_profit_gap 17, eop 1
- bear: 
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 3
- hawk: take_profit 28, max_hold 64, stop_loss 95, stop_loss_gap 20, take_profit_gap 8

