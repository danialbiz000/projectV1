# Backtest — 2026-12-16

Period **2023-12-17 → 2026-12-16** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 47.81%, CAGR 13.99%, max DD 19%, Sharpe 0.624.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 50.77% | 14.75% | 24.57% | 0.664 | 49% | 1.198 | 343 | — |
| Owl — Mean Reversion (owl) | 43.89% | 12.97% | 27.66% | 0.556 | 49.4% | 1.153 | 417 | — |
| Momentum — 12-1 Factor (momentum) | 44.79% | 13.2% | 28.83% | 0.451 | 45% | 1.281 | 80 | — |
| MACD — Momentum Cross (macd) | 21.68% | 6.8% | 30.76% | 0.226 | 48.8% | 1.12 | 160 | — |
| Bollinger — Band Reversion (bb) | 12.47% | 4.02% | 22.14% | 0.044 | 42.7% | 1.067 | 375 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Fox — Contrarian (fox) | 6.71% | 2.2% | 24.15% | -0.047 | 44.7% | 1.029 | 360 | — |
| Hawk — Breakout Momentum (hawk) | -17.06% | -6.08% | 32.67% | -0.604 | 39.3% | 0.891 | 214 | — |
| Bull — Golden Cross (bull) | -19.98% | -7.2% | 23.27% | -0.75 | 40% | 0.754 | 80 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.57% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 12.97% below buy-and-hold 13.99%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [MEDIUM] Sharpe 0.451 (< 0.5)
- [HIGH] max drawdown 28.83% (> 20%)
- [MEDIUM] CAGR 13.2% below buy-and-hold 13.99%
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.226 (< 0.5)
- [HIGH] max drawdown 30.76% (> 20%)
- [MEDIUM] CAGR 6.8% below buy-and-hold 13.99%
- [MEDIUM] 16 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.044 (< 0.5)
- [HIGH] max drawdown 22.14% (> 20%)
- [MEDIUM] CAGR 4.02% below buy-and-hold 13.99%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 13.99%

**fox**
- [HIGH] Sharpe -0.047 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 2.2% below buy-and-hold 13.99%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**hawk**
- [HIGH] profit factor 0.891 < 1: loses money after costs
- [HIGH] Sharpe -0.604 (< 0.5)
- [HIGH] max drawdown 32.67% (> 20%)
- [MEDIUM] CAGR -6.08% below buy-and-hold 13.99%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.754 < 1: loses money after costs
- [HIGH] Sharpe -0.75 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -7.2% below buy-and-hold 13.99%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 122, take_profit 72, stop_loss_gap 29, take_profit_gap 22, eop 2
- owl: max_hold 118, take_profit 88, take_profit_gap 32, stop_loss 150, stop_loss_gap 25, eop 4
- momentum: stop_loss 24, take_profit 15, take_profit_gap 5, max_hold 18, stop_loss_gap 16, eop 2
- macd: stop_loss_gap 16, max_hold 56, take_profit_gap 5, take_profit 27, stop_loss 54, eop 2
- bb: max_hold 80, stop_loss 166, take_profit 80, take_profit_gap 15, stop_loss_gap 31, eop 3
- bear: 
- fox: stop_loss_gap 38, stop_loss 141, max_hold 81, take_profit 79, take_profit_gap 18, eop 3
- hawk: stop_loss 93, max_hold 63, take_profit 30, stop_loss_gap 20, take_profit_gap 7, eop 1
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 2

