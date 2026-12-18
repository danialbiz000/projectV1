# Backtest — 2026-11-30

Period **2023-12-01 → 2026-11-30** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 60.81%, CAGR 17.28%, max DD 19%, Sharpe 0.795.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 59.51% | 16.96% | 24.45% | 0.776 | 50.1% | 1.236 | 339 | — |
| Momentum — 12-1 Factor (momentum) | 82.69% | 22.41% | 28.84% | 0.763 | 50% | 1.499 | 78 | — |
| Owl — Mean Reversion (owl) | 56.67% | 16.26% | 21.61% | 0.735 | 50.7% | 1.204 | 410 | — |
| Bollinger — Band Reversion (bb) | 23.47% | 7.33% | 18.72% | 0.269 | 44.1% | 1.124 | 370 | — |
| MACD — Momentum Cross (macd) | 22.98% | 7.19% | 26.75% | 0.251 | 48.4% | 1.142 | 157 | — |
| Fox — Contrarian (fox) | 10.39% | 3.37% | 24.77% | 0.022 | 45.1% | 1.045 | 350 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -7.76% | -2.68% | 24.1% | -0.415 | 43.8% | 0.912 | 80 | — |
| Hawk — Breakout Momentum (hawk) | -15.05% | -5.33% | 33.44% | -0.548 | 40.1% | 0.911 | 217 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [MEDIUM] CAGR 16.96% below buy-and-hold 17.28%
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 28.84% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**owl**
- [HIGH] max drawdown 21.61% (> 20%)
- [MEDIUM] CAGR 16.26% below buy-and-hold 17.28%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**bb**
- [MEDIUM] Sharpe 0.269 (< 0.5)
- [MEDIUM] CAGR 7.33% below buy-and-hold 17.28%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.251 (< 0.5)
- [HIGH] max drawdown 26.75% (> 20%)
- [MEDIUM] CAGR 7.19% below buy-and-hold 17.28%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.022 (< 0.5)
- [HIGH] max drawdown 24.77% (> 20%)
- [MEDIUM] CAGR 3.37% below buy-and-hold 17.28%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 17.28%

**bull**
- [HIGH] profit factor 0.912 < 1: loses money after costs
- [HIGH] Sharpe -0.415 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -2.68% below buy-and-hold 17.28%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.911 < 1: loses money after costs
- [HIGH] Sharpe -0.548 (< 0.5)
- [HIGH] max drawdown 33.44% (> 20%)
- [MEDIUM] CAGR -5.33% below buy-and-hold 17.28%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- rsi: max_hold 97, take_profit 71, stop_loss 118, stop_loss_gap 27, take_profit_gap 22, eop 4
- momentum: take_profit 17, max_hold 18, stop_loss 20, stop_loss_gap 16, take_profit_gap 4, eop 3
- owl: stop_loss_gap 25, take_profit 89, max_hold 117, take_profit_gap 33, stop_loss 144, eop 2
- bb: max_hold 83, take_profit_gap 16, stop_loss 160, take_profit 80, stop_loss_gap 31
- macd: stop_loss 54, take_profit 27, take_profit_gap 6, max_hold 55, stop_loss_gap 13, eop 2
- fox: take_profit 77, stop_loss_gap 36, stop_loss 136, max_hold 80, take_profit_gap 17, eop 4
- bear: 
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 2
- hawk: take_profit 32, max_hold 63, stop_loss 95, stop_loss_gap 20, take_profit_gap 7

