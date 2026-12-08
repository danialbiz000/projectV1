# Backtest — 2026-12-08

Period **2023-12-09 → 2026-12-08** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 57.58%, CAGR 16.48%, max DD 19%, Sharpe 0.756.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 95.61% | 25.25% | 27.77% | 0.858 | 50.6% | 1.563 | 77 | — |
| RSI — Oversold Bounce (rsi) | 61.69% | 17.5% | 24.45% | 0.805 | 50.1% | 1.242 | 341 | — |
| Owl — Mean Reversion (owl) | 54.53% | 15.73% | 22.84% | 0.706 | 49.9% | 1.197 | 411 | — |
| MACD — Momentum Cross (macd) | 26.07% | 8.08% | 28.91% | 0.303 | 50% | 1.15 | 160 | — |
| Bollinger — Band Reversion (bb) | 21.27% | 6.69% | 18.93% | 0.226 | 44.1% | 1.114 | 370 | — |
| Fox — Contrarian (fox) | 14.56% | 4.67% | 23.91% | 0.098 | 45.5% | 1.065 | 352 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -13.91% | -4.9% | 33.87% | -0.511 | 40.2% | 0.916 | 214 | — |
| Bull — Golden Cross (bull) | -13.57% | -4.77% | 23.84% | -0.58 | 43.2% | 0.836 | 81 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 27.77% (> 20%)
- [MEDIUM] 15 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 22.84% (> 20%)
- [MEDIUM] CAGR 15.73% below buy-and-hold 16.48%
- [HIGH] 24 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.303 (< 0.5)
- [HIGH] max drawdown 28.91% (> 20%)
- [MEDIUM] CAGR 8.08% below buy-and-hold 16.48%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.226 (< 0.5)
- [MEDIUM] CAGR 6.69% below buy-and-hold 16.48%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.098 (< 0.5)
- [HIGH] max drawdown 23.91% (> 20%)
- [MEDIUM] CAGR 4.67% below buy-and-hold 16.48%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 16.48%

**hawk**
- [HIGH] profit factor 0.916 < 1: loses money after costs
- [HIGH] Sharpe -0.511 (< 0.5)
- [HIGH] max drawdown 33.87% (> 20%)
- [MEDIUM] CAGR -4.9% below buy-and-hold 16.48%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.836 < 1: loses money after costs
- [HIGH] Sharpe -0.58 (< 0.5)
- [HIGH] max drawdown 23.84% (> 20%)
- [MEDIUM] CAGR -4.77% below buy-and-hold 16.48%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- momentum: take_profit 18, stop_loss 20, max_hold 17, stop_loss_gap 15, take_profit_gap 4, eop 3
- rsi: take_profit 73, max_hold 95, stop_loss 120, stop_loss_gap 27, take_profit_gap 22, eop 4
- owl: take_profit_gap 33, max_hold 118, take_profit 87, stop_loss 145, stop_loss_gap 24, eop 4
- macd: take_profit 27, stop_loss_gap 14, max_hold 55, stop_loss 54, take_profit_gap 7, eop 3
- bb: take_profit_gap 16, max_hold 82, stop_loss 160, take_profit 80, stop_loss_gap 31, eop 1
- fox: take_profit 80, stop_loss_gap 36, stop_loss 137, max_hold 81, take_profit_gap 17, eop 1
- bear: 
- hawk: take_profit 32, max_hold 64, stop_loss_gap 20, take_profit_gap 7, stop_loss 91
- bull: take_profit 8, stop_loss 39, stop_loss_gap 6, max_hold 24, take_profit_gap 1, eop 3

