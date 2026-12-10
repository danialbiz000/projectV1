# Backtest — 2026-12-02

Period **2023-12-03 → 2026-12-02** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 62.17%, CAGR 17.59%, max DD 19%, Sharpe 0.822.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 88.84% | 23.74% | 28.98% | 0.806 | 50.6% | 1.525 | 77 | — |
| RSI — Oversold Bounce (rsi) | 60.33% | 17.14% | 24.45% | 0.784 | 50% | 1.239 | 340 | — |
| Owl — Mean Reversion (owl) | 58.51% | 16.69% | 21.56% | 0.758 | 50.9% | 1.211 | 411 | — |
| Bollinger — Band Reversion (bb) | 23.47% | 7.32% | 18.72% | 0.268 | 44.1% | 1.124 | 370 | — |
| MACD — Momentum Cross (macd) | 19.56% | 6.17% | 27.66% | 0.188 | 48.1% | 1.118 | 158 | — |
| Fox — Contrarian (fox) | 14.32% | 4.59% | 24.77% | 0.094 | 45.7% | 1.062 | 352 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -7.56% | -2.6% | 24.1% | -0.41 | 43.8% | 0.914 | 80 | — |
| Hawk — Breakout Momentum (hawk) | -16.75% | -5.96% | 32.53% | -0.611 | 39.2% | 0.896 | 217 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 28.98% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [MEDIUM] CAGR 17.14% below buy-and-hold 17.59%
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 21.56% (> 20%)
- [MEDIUM] CAGR 16.69% below buy-and-hold 17.59%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**bb**
- [MEDIUM] Sharpe 0.268 (< 0.5)
- [MEDIUM] CAGR 7.32% below buy-and-hold 17.59%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.188 (< 0.5)
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 6.17% below buy-and-hold 17.59%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.094 (< 0.5)
- [HIGH] max drawdown 24.77% (> 20%)
- [MEDIUM] CAGR 4.59% below buy-and-hold 17.59%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 17.59%

**bull**
- [HIGH] profit factor 0.914 < 1: loses money after costs
- [HIGH] Sharpe -0.41 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -2.6% below buy-and-hold 17.59%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.896 < 1: loses money after costs
- [HIGH] Sharpe -0.611 (< 0.5)
- [HIGH] max drawdown 32.53% (> 20%)
- [MEDIUM] CAGR -5.96% below buy-and-hold 17.59%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- momentum: take_profit 17, max_hold 18, stop_loss 19, stop_loss_gap 16, take_profit_gap 4, eop 3
- rsi: max_hold 97, take_profit 72, stop_loss 119, stop_loss_gap 27, take_profit_gap 22, eop 3
- owl: take_profit 89, stop_loss_gap 25, max_hold 117, take_profit_gap 33, stop_loss 144, eop 3
- bb: max_hold 83, take_profit_gap 16, stop_loss 160, take_profit 80, stop_loss_gap 31
- macd: stop_loss 55, take_profit 27, take_profit_gap 6, max_hold 55, stop_loss_gap 13, eop 2
- fox: take_profit 80, stop_loss_gap 36, stop_loss 136, max_hold 80, take_profit_gap 17, eop 3
- bear: 
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 2
- hawk: take_profit_gap 8, max_hold 63, stop_loss 95, stop_loss_gap 21, take_profit 30

