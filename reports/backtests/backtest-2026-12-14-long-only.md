# Backtest — 2026-12-14

Period **2023-12-15 → 2026-12-14** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 48.55%, CAGR 14.2%, max DD 19%, Sharpe 0.641.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 56.95% | 16.33% | 24.42% | 0.744 | 49.4% | 1.22 | 342 | — |
| Owl — Mean Reversion (owl) | 46.2% | 13.59% | 26.45% | 0.589 | 49.5% | 1.162 | 414 | — |
| Momentum — 12-1 Factor (momentum) | 49.41% | 14.42% | 28.7% | 0.495 | 45% | 1.313 | 80 | — |
| MACD — Momentum Cross (macd) | 24.48% | 7.62% | 29.99% | 0.27 | 47.5% | 1.133 | 158 | — |
| Bollinger — Band Reversion (bb) | 15.23% | 4.87% | 20.86% | 0.103 | 43.2% | 1.081 | 373 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Fox — Contrarian (fox) | 6.79% | 2.23% | 24.15% | -0.045 | 44.5% | 1.03 | 357 | — |
| Hawk — Breakout Momentum (hawk) | -15.69% | -5.57% | 33.44% | -0.57 | 40.6% | 0.901 | 212 | — |
| Bull — Golden Cross (bull) | -18.72% | -6.72% | 23.27% | -0.715 | 41.3% | 0.767 | 80 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.42% (> 20%)
- [HIGH] 28 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 26.45% (> 20%)
- [MEDIUM] CAGR 13.59% below buy-and-hold 14.2%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [MEDIUM] Sharpe 0.495 (< 0.5)
- [HIGH] max drawdown 28.7% (> 20%)
- [MEDIUM] 16 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.27 (< 0.5)
- [HIGH] max drawdown 29.99% (> 20%)
- [MEDIUM] CAGR 7.62% below buy-and-hold 14.2%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.103 (< 0.5)
- [HIGH] max drawdown 20.86% (> 20%)
- [MEDIUM] CAGR 4.87% below buy-and-hold 14.2%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 14.2%

**fox**
- [HIGH] Sharpe -0.045 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 2.23% below buy-and-hold 14.2%
- [HIGH] 37 stops gapped through (worst -12.7% vs stop -4%)

**hawk**
- [HIGH] profit factor 0.901 < 1: loses money after costs
- [HIGH] Sharpe -0.57 (< 0.5)
- [HIGH] max drawdown 33.44% (> 20%)
- [MEDIUM] CAGR -5.57% below buy-and-hold 14.2%
- [HIGH] 19 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.767 < 1: loses money after costs
- [HIGH] Sharpe -0.715 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -6.72% below buy-and-hold 14.2%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: take_profit 73, max_hold 96, stop_loss 121, stop_loss_gap 28, take_profit_gap 22, eop 2
- owl: take_profit 88, max_hold 119, take_profit_gap 32, stop_loss 147, stop_loss_gap 25, eop 3
- momentum: stop_loss 23, take_profit 15, take_profit_gap 5, max_hold 18, stop_loss_gap 16, eop 3
- macd: stop_loss_gap 14, take_profit 28, take_profit_gap 5, max_hold 54, stop_loss 56, eop 1
- bb: max_hold 82, stop_loss 163, take_profit 80, take_profit_gap 15, stop_loss_gap 31, eop 2
- bear: 
- fox: stop_loss_gap 37, stop_loss 139, max_hold 81, take_profit 79, take_profit_gap 17, eop 4
- hawk: max_hold 65, take_profit_gap 8, stop_loss 90, take_profit 28, stop_loss_gap 19, eop 2
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 2

