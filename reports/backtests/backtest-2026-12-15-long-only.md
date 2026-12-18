# Backtest — 2026-12-15

Period **2023-12-16 → 2026-12-15** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 46.2%, CAGR 13.59%, max DD 19%, Sharpe 0.602.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 50.88% | 14.8% | 24.56% | 0.666 | 49% | 1.199 | 343 | — |
| Owl — Mean Reversion (owl) | 43.35% | 12.84% | 27.67% | 0.549 | 49.3% | 1.151 | 414 | — |
| Momentum — 12-1 Factor (momentum) | 45.27% | 13.35% | 28.83% | 0.456 | 45% | 1.285 | 80 | — |
| MACD — Momentum Cross (macd) | 20.93% | 6.59% | 30.77% | 0.213 | 48.4% | 1.116 | 159 | — |
| Bollinger — Band Reversion (bb) | 12.51% | 4.04% | 22.11% | 0.045 | 42.6% | 1.067 | 373 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Fox — Contrarian (fox) | 6.54% | 2.15% | 24.15% | -0.05 | 44.5% | 1.029 | 357 | — |
| Hawk — Breakout Momentum (hawk) | -17.87% | -6.39% | 32.67% | -0.625 | 38.8% | 0.886 | 214 | — |
| Bull — Golden Cross (bull) | -19.76% | -7.12% | 23.27% | -0.744 | 40% | 0.756 | 80 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.56% (> 20%)
- [HIGH] 28 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.67% (> 20%)
- [MEDIUM] CAGR 12.84% below buy-and-hold 13.59%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [MEDIUM] Sharpe 0.456 (< 0.5)
- [HIGH] max drawdown 28.83% (> 20%)
- [MEDIUM] CAGR 13.35% below buy-and-hold 13.59%
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.213 (< 0.5)
- [HIGH] max drawdown 30.77% (> 20%)
- [MEDIUM] CAGR 6.59% below buy-and-hold 13.59%
- [MEDIUM] 16 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.045 (< 0.5)
- [HIGH] max drawdown 22.11% (> 20%)
- [MEDIUM] CAGR 4.04% below buy-and-hold 13.59%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 13.59%

**fox**
- [HIGH] Sharpe -0.05 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 2.15% below buy-and-hold 13.59%
- [HIGH] 37 stops gapped through (worst -12.7% vs stop -4%)

**hawk**
- [HIGH] profit factor 0.886 < 1: loses money after costs
- [HIGH] Sharpe -0.625 (< 0.5)
- [HIGH] max drawdown 32.67% (> 20%)
- [MEDIUM] CAGR -6.39% below buy-and-hold 13.59%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.756 < 1: loses money after costs
- [HIGH] Sharpe -0.744 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -7.12% below buy-and-hold 13.59%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 121, take_profit 72, stop_loss_gap 28, take_profit_gap 22, eop 4
- owl: max_hold 118, take_profit 88, take_profit_gap 32, stop_loss 150, stop_loss_gap 25, eop 1
- momentum: stop_loss 23, take_profit 15, take_profit_gap 5, max_hold 18, stop_loss_gap 16, eop 3
- macd: stop_loss_gap 16, max_hold 56, take_profit_gap 5, take_profit 27, stop_loss 54, eop 1
- bb: max_hold 80, stop_loss 165, take_profit 80, take_profit_gap 15, stop_loss_gap 31, eop 2
- bear: 
- fox: stop_loss_gap 37, stop_loss 141, max_hold 81, take_profit 79, take_profit_gap 18, eop 1
- hawk: stop_loss 93, max_hold 63, take_profit 30, stop_loss_gap 20, take_profit_gap 7, eop 1
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 2

