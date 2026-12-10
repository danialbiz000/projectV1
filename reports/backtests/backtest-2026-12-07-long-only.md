# Backtest — 2026-12-07

Period **2023-12-08 → 2026-12-07** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 57.64%, CAGR 16.5%, max DD 19%, Sharpe 0.755.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 95.99% | 25.33% | 27.88% | 0.861 | 49.4% | 1.562 | 77 | — |
| RSI — Oversold Bounce (rsi) | 60.86% | 17.29% | 24.39% | 0.795 | 50.1% | 1.239 | 341 | — |
| Owl — Mean Reversion (owl) | 52.89% | 15.31% | 22.84% | 0.683 | 50% | 1.191 | 410 | — |
| MACD — Momentum Cross (macd) | 31.33% | 9.58% | 28.51% | 0.395 | 48.4% | 1.168 | 161 | — |
| Bollinger — Band Reversion (bb) | 20.22% | 6.37% | 18.93% | 0.205 | 44.1% | 1.109 | 370 | — |
| Fox — Contrarian (fox) | 13.09% | 4.22% | 23.91% | 0.072 | 45.5% | 1.058 | 352 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -9.05% | -3.13% | 33.81% | -0.402 | 40.4% | 0.947 | 213 | — |
| Bull — Golden Cross (bull) | -8.92% | -3.09% | 24.1% | -0.444 | 43.2% | 0.899 | 81 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 27.88% (> 20%)
- [MEDIUM] 15 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.39% (> 20%)
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 22.84% (> 20%)
- [MEDIUM] CAGR 15.31% below buy-and-hold 16.5%
- [HIGH] 24 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.395 (< 0.5)
- [HIGH] max drawdown 28.51% (> 20%)
- [MEDIUM] CAGR 9.58% below buy-and-hold 16.5%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.205 (< 0.5)
- [MEDIUM] CAGR 6.37% below buy-and-hold 16.5%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.072 (< 0.5)
- [HIGH] max drawdown 23.91% (> 20%)
- [MEDIUM] CAGR 4.22% below buy-and-hold 16.5%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 16.5%

**hawk**
- [HIGH] profit factor 0.947 < 1: loses money after costs
- [HIGH] Sharpe -0.402 (< 0.5)
- [HIGH] max drawdown 33.81% (> 20%)
- [MEDIUM] CAGR -3.13% below buy-and-hold 16.5%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.899 < 1: loses money after costs
- [HIGH] Sharpe -0.444 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -3.09% below buy-and-hold 16.5%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- momentum: take_profit_gap 6, take_profit 16, stop_loss 20, max_hold 17, stop_loss_gap 15, eop 3
- rsi: take_profit 73, max_hold 95, stop_loss 120, stop_loss_gap 27, take_profit_gap 22, eop 4
- owl: max_hold 118, take_profit_gap 33, take_profit 87, stop_loss 145, stop_loss_gap 24, eop 3
- macd: take_profit 29, stop_loss 55, take_profit_gap 6, stop_loss_gap 14, max_hold 54, eop 3
- bb: take_profit_gap 16, max_hold 82, stop_loss 160, take_profit 80, stop_loss_gap 31, eop 1
- fox: take_profit 80, stop_loss_gap 36, stop_loss 137, max_hold 80, take_profit_gap 17, eop 2
- bear: 
- hawk: take_profit 31, stop_loss 90, max_hold 64, stop_loss_gap 20, take_profit_gap 8
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 3

