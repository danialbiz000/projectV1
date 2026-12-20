# Backtest — 2026-12-10

Period **2023-12-11 → 2026-12-10** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 53.04%, CAGR 15.3%, max DD 19%, Sharpe 0.69.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 89.18% | 23.78% | 27.77% | 0.809 | 48.1% | 1.516 | 77 | — |
| RSI — Oversold Bounce (rsi) | 58.15% | 16.58% | 24.45% | 0.757 | 49.9% | 1.226 | 341 | — |
| Owl — Mean Reversion (owl) | 48.83% | 14.23% | 25.04% | 0.624 | 49.6% | 1.173 | 411 | — |
| MACD — Momentum Cross (macd) | 22.6% | 7.06% | 29.86% | 0.241 | 48.8% | 1.127 | 160 | — |
| Bollinger — Band Reversion (bb) | 19.29% | 6.08% | 19.01% | 0.185 | 43.8% | 1.103 | 370 | — |
| Fox — Contrarian (fox) | 10.8% | 3.49% | 23.91% | 0.03 | 44.8% | 1.047 | 355 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -14.81% | -5.22% | 33.87% | -0.533 | 39.8% | 0.911 | 216 | — |
| Bull — Golden Cross (bull) | -15.47% | -5.47% | 23.84% | -0.629 | 42% | 0.815 | 81 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 27.77% (> 20%)
- [MEDIUM] 15 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 25.04% (> 20%)
- [MEDIUM] CAGR 14.23% below buy-and-hold 15.3%
- [HIGH] 24 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.241 (< 0.5)
- [HIGH] max drawdown 29.86% (> 20%)
- [MEDIUM] CAGR 7.06% below buy-and-hold 15.3%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.185 (< 0.5)
- [MEDIUM] CAGR 6.08% below buy-and-hold 15.3%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.03 (< 0.5)
- [HIGH] max drawdown 23.91% (> 20%)
- [MEDIUM] CAGR 3.49% below buy-and-hold 15.3%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.3%

**hawk**
- [HIGH] profit factor 0.911 < 1: loses money after costs
- [HIGH] Sharpe -0.533 (< 0.5)
- [HIGH] max drawdown 33.87% (> 20%)
- [MEDIUM] CAGR -5.22% below buy-and-hold 15.3%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.815 < 1: loses money after costs
- [HIGH] Sharpe -0.629 (< 0.5)
- [HIGH] max drawdown 23.84% (> 20%)
- [MEDIUM] CAGR -5.47% below buy-and-hold 15.3%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- momentum: take_profit 18, stop_loss 20, max_hold 17, stop_loss_gap 15, take_profit_gap 4, eop 3
- rsi: take_profit 73, max_hold 97, stop_loss 121, stop_loss_gap 27, take_profit_gap 22, eop 1
- owl: take_profit_gap 33, max_hold 119, take_profit 87, stop_loss 146, stop_loss_gap 24, eop 2
- macd: take_profit 27, stop_loss_gap 14, max_hold 56, stop_loss 54, take_profit_gap 7, eop 2
- bb: take_profit_gap 16, max_hold 82, stop_loss 161, take_profit 80, stop_loss_gap 31
- fox: take_profit 80, stop_loss_gap 36, stop_loss 137, max_hold 81, take_profit_gap 17, eop 4
- bear: 
- hawk: take_profit 32, max_hold 64, stop_loss_gap 20, take_profit_gap 7, stop_loss 91, eop 2
- bull: take_profit 8, stop_loss 39, stop_loss_gap 6, max_hold 24, take_profit_gap 1, eop 3

