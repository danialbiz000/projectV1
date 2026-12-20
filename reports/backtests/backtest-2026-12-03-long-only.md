# Backtest — 2026-12-03

Period **2023-12-04 → 2026-12-03** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 62.24%, CAGR 17.58%, max DD 19%, Sharpe 0.822.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 87.74% | 23.47% | 28.98% | 0.797 | 50.6% | 1.518 | 77 | — |
| RSI — Oversold Bounce (rsi) | 60.89% | 17.25% | 24.45% | 0.791 | 49.9% | 1.24 | 341 | — |
| Owl — Mean Reversion (owl) | 57.08% | 16.31% | 21.56% | 0.738 | 50.6% | 1.205 | 411 | — |
| Bollinger — Band Reversion (bb) | 23.47% | 7.31% | 18.72% | 0.268 | 44.1% | 1.124 | 370 | — |
| MACD — Momentum Cross (macd) | 18.74% | 5.92% | 28.16% | 0.172 | 48.4% | 1.113 | 159 | — |
| Fox — Contrarian (fox) | 15.17% | 4.84% | 24.77% | 0.108 | 45.5% | 1.066 | 352 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -7.53% | -2.59% | 24.1% | -0.41 | 44.4% | 0.915 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -16.75% | -5.95% | 32.53% | -0.611 | 39.2% | 0.896 | 217 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 28.98% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [MEDIUM] CAGR 17.25% below buy-and-hold 17.58%
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 21.56% (> 20%)
- [MEDIUM] CAGR 16.31% below buy-and-hold 17.58%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**bb**
- [MEDIUM] Sharpe 0.268 (< 0.5)
- [MEDIUM] CAGR 7.31% below buy-and-hold 17.58%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.172 (< 0.5)
- [HIGH] max drawdown 28.16% (> 20%)
- [MEDIUM] CAGR 5.92% below buy-and-hold 17.58%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.108 (< 0.5)
- [HIGH] max drawdown 24.77% (> 20%)
- [MEDIUM] CAGR 4.84% below buy-and-hold 17.58%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 17.58%

**bull**
- [HIGH] profit factor 0.915 < 1: loses money after costs
- [HIGH] Sharpe -0.41 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -2.59% below buy-and-hold 17.58%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.896 < 1: loses money after costs
- [HIGH] Sharpe -0.611 (< 0.5)
- [HIGH] max drawdown 32.53% (> 20%)
- [MEDIUM] CAGR -5.95% below buy-and-hold 17.58%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- momentum: take_profit 17, max_hold 18, stop_loss 19, stop_loss_gap 16, take_profit_gap 4, eop 3
- rsi: max_hold 97, take_profit 72, stop_loss 119, stop_loss_gap 27, take_profit_gap 22, eop 4
- owl: take_profit 89, stop_loss_gap 25, max_hold 117, take_profit_gap 33, stop_loss 144, eop 3
- bb: max_hold 83, take_profit_gap 16, stop_loss 160, take_profit 80, stop_loss_gap 31
- macd: stop_loss 55, take_profit 27, take_profit_gap 6, max_hold 55, stop_loss_gap 14, eop 2
- fox: take_profit 81, stop_loss_gap 36, stop_loss 136, max_hold 80, take_profit_gap 17, eop 2
- bear: 
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 3
- hawk: take_profit_gap 8, max_hold 63, stop_loss 95, stop_loss_gap 21, take_profit 30

