# Backtest — 2026-12-01

Period **2023-12-02 → 2026-12-01** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 62.21%, CAGR 17.62%, max DD 19%, Sharpe 0.824.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 89.91% | 24.01% | 28.98% | 0.814 | 50.6% | 1.531 | 77 | — |
| RSI — Oversold Bounce (rsi) | 58.93% | 16.82% | 24.45% | 0.768 | 49.9% | 1.233 | 339 | — |
| Owl — Mean Reversion (owl) | 58.46% | 16.7% | 21.56% | 0.758 | 50.7% | 1.21 | 410 | — |
| Bollinger — Band Reversion (bb) | 23.47% | 7.33% | 18.72% | 0.269 | 44.1% | 1.124 | 370 | — |
| MACD — Momentum Cross (macd) | 21.71% | 6.82% | 26.75% | 0.228 | 48.1% | 1.133 | 158 | — |
| Fox — Contrarian (fox) | 13.62% | 4.38% | 24.77% | 0.082 | 45.4% | 1.059 | 350 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -7.7% | -2.65% | 24.1% | -0.414 | 43.8% | 0.913 | 80 | — |
| Hawk — Breakout Momentum (hawk) | -16.75% | -5.97% | 32.53% | -0.611 | 39.2% | 0.896 | 217 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 28.98% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [MEDIUM] CAGR 16.82% below buy-and-hold 17.62%
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 21.56% (> 20%)
- [MEDIUM] CAGR 16.7% below buy-and-hold 17.62%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**bb**
- [MEDIUM] Sharpe 0.269 (< 0.5)
- [MEDIUM] CAGR 7.33% below buy-and-hold 17.62%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**macd**
- [MEDIUM] Sharpe 0.228 (< 0.5)
- [HIGH] max drawdown 26.75% (> 20%)
- [MEDIUM] CAGR 6.82% below buy-and-hold 17.62%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**fox**
- [MEDIUM] Sharpe 0.082 (< 0.5)
- [HIGH] max drawdown 24.77% (> 20%)
- [MEDIUM] CAGR 4.38% below buy-and-hold 17.62%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 17.62%

**bull**
- [HIGH] profit factor 0.913 < 1: loses money after costs
- [HIGH] Sharpe -0.414 (< 0.5)
- [HIGH] max drawdown 24.1% (> 20%)
- [MEDIUM] CAGR -2.65% below buy-and-hold 17.62%
- [MEDIUM] 5 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.896 < 1: loses money after costs
- [HIGH] Sharpe -0.611 (< 0.5)
- [HIGH] max drawdown 32.53% (> 20%)
- [MEDIUM] CAGR -5.97% below buy-and-hold 17.62%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- momentum: take_profit 17, max_hold 18, stop_loss 19, stop_loss_gap 16, take_profit_gap 4, eop 3
- rsi: max_hold 97, take_profit 71, stop_loss 119, stop_loss_gap 27, take_profit_gap 22, eop 3
- owl: take_profit 89, stop_loss_gap 25, max_hold 117, take_profit_gap 33, stop_loss 144, eop 2
- bb: max_hold 83, take_profit_gap 16, stop_loss 160, take_profit 80, stop_loss_gap 31
- macd: stop_loss 54, take_profit 27, take_profit_gap 6, max_hold 55, stop_loss_gap 13, eop 3
- fox: take_profit 79, stop_loss_gap 36, stop_loss 136, max_hold 80, take_profit_gap 17, eop 2
- bear: 
- bull: take_profit 9, stop_loss 39, max_hold 24, stop_loss_gap 5, take_profit_gap 1, eop 2
- hawk: take_profit_gap 8, max_hold 63, stop_loss 95, stop_loss_gap 21, take_profit 30

