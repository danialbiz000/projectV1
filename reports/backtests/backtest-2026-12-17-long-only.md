# Backtest — 2026-12-17

Period **2023-12-18 → 2026-12-17** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 52.69%, CAGR 15.22%, max DD 19%, Sharpe 0.687.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 55.57% | 15.94% | 24.56% | 0.724 | 49.9% | 1.218 | 345 | — |
| Owl — Mean Reversion (owl) | 48.54% | 14.16% | 27.66% | 0.616 | 49.9% | 1.17 | 417 | — |
| Momentum — 12-1 Factor (momentum) | 46.39% | 13.6% | 28.83% | 0.465 | 45.7% | 1.291 | 81 | — |
| MACD — Momentum Cross (macd) | 26.28% | 8.12% | 30.76% | 0.306 | 49.4% | 1.146 | 160 | — |
| Bollinger — Band Reversion (bb) | 14.21% | 4.55% | 22.11% | 0.081 | 43.1% | 1.077 | 376 | — |
| Fox — Contrarian (fox) | 11.07% | 3.57% | 24.15% | 0.036 | 45.2% | 1.048 | 361 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -16.02% | -5.68% | 32.67% | -0.576 | 39.3% | 0.898 | 214 | — |
| Bull — Golden Cross (bull) | -18.2% | -6.5% | 23.27% | -0.695 | 43.2% | 0.773 | 81 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.56% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 14.16% below buy-and-hold 15.22%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [MEDIUM] Sharpe 0.465 (< 0.5)
- [HIGH] max drawdown 28.83% (> 20%)
- [MEDIUM] CAGR 13.6% below buy-and-hold 15.22%
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.306 (< 0.5)
- [HIGH] max drawdown 30.76% (> 20%)
- [MEDIUM] CAGR 8.12% below buy-and-hold 15.22%
- [MEDIUM] 16 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.081 (< 0.5)
- [HIGH] max drawdown 22.11% (> 20%)
- [MEDIUM] CAGR 4.55% below buy-and-hold 15.22%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.036 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 3.57% below buy-and-hold 15.22%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.22%

**hawk**
- [HIGH] profit factor 0.898 < 1: loses money after costs
- [HIGH] Sharpe -0.576 (< 0.5)
- [HIGH] max drawdown 32.67% (> 20%)
- [MEDIUM] CAGR -5.68% below buy-and-hold 15.22%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.773 < 1: loses money after costs
- [HIGH] Sharpe -0.695 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -6.5% below buy-and-hold 15.22%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 122, take_profit 72, stop_loss_gap 29, take_profit_gap 22, eop 4
- owl: max_hold 118, take_profit 88, take_profit_gap 33, stop_loss 150, stop_loss_gap 25, eop 3
- momentum: stop_loss 24, take_profit 15, take_profit_gap 5, max_hold 18, stop_loss_gap 16, eop 3
- macd: stop_loss_gap 16, max_hold 56, take_profit_gap 5, take_profit 28, stop_loss 54, eop 1
- bb: max_hold 80, stop_loss 166, take_profit 80, take_profit_gap 15, stop_loss_gap 31, eop 4
- fox: stop_loss_gap 38, stop_loss 141, max_hold 81, take_profit 79, take_profit_gap 19, eop 3
- bear: 
- hawk: stop_loss 93, max_hold 63, take_profit 30, stop_loss_gap 20, take_profit_gap 7, eop 1
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 3

