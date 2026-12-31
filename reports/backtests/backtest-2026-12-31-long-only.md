# Backtest — 2026-12-31

Period **2024-01-01 → 2026-12-31** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 53.21%, CAGR 15.35%, max DD 19%, Sharpe 0.696.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 82.81% | 22.37% | 29.52% | 0.759 | 48.1% | 1.459 | 79 | — |
| RSI — Oversold Bounce (rsi) | 55.39% | 15.89% | 24.88% | 0.716 | 49.6% | 1.218 | 347 | — |
| Owl — Mean Reversion (owl) | 49.61% | 14.43% | 27.66% | 0.632 | 49.8% | 1.178 | 416 | — |
| MACD — Momentum Cross (macd) | 17.64% | 5.59% | 30.07% | 0.151 | 47.5% | 1.106 | 160 | — |
| Bollinger — Band Reversion (bb) | 17.42% | 5.52% | 22.04% | 0.147 | 43.2% | 1.095 | 375 | — |
| Fox — Contrarian (fox) | 12.02% | 3.87% | 24.15% | 0.054 | 44.9% | 1.052 | 365 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -14.77% | -5.21% | 26.7% | -0.604 | 43.9% | 0.819 | 82 | — |
| Hawk — Breakout Momentum (hawk) | -25.24% | -9.28% | 33.48% | -0.865 | 38% | 0.824 | 213 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 29.52% (> 20%)
- [MEDIUM] 14 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.88% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 14.43% below buy-and-hold 15.35%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.151 (< 0.5)
- [HIGH] max drawdown 30.07% (> 20%)
- [MEDIUM] CAGR 5.59% below buy-and-hold 15.35%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.147 (< 0.5)
- [HIGH] max drawdown 22.04% (> 20%)
- [MEDIUM] CAGR 5.52% below buy-and-hold 15.35%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.054 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 3.87% below buy-and-hold 15.35%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.35%

**bull**
- [HIGH] profit factor 0.819 < 1: loses money after costs
- [HIGH] Sharpe -0.604 (< 0.5)
- [HIGH] max drawdown 26.7% (> 20%)
- [MEDIUM] CAGR -5.21% below buy-and-hold 15.35%
- [MEDIUM] 7 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.824 < 1: loses money after costs
- [HIGH] Sharpe -0.865 (< 0.5)
- [HIGH] max drawdown 33.48% (> 20%)
- [MEDIUM] CAGR -9.28% below buy-and-hold 15.35%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- momentum: take_profit_gap 6, take_profit 15, stop_loss 24, max_hold 17, stop_loss_gap 14, eop 3
- rsi: stop_loss 123, take_profit 74, stop_loss_gap 29, max_hold 96, take_profit_gap 22, eop 3
- owl: take_profit 89, take_profit_gap 34, max_hold 116, stop_loss 150, stop_loss_gap 25, eop 2
- macd: stop_loss 57, take_profit_gap 6, stop_loss_gap 14, max_hold 55, take_profit 26, eop 2
- bb: stop_loss 166, max_hold 80, take_profit 83, take_profit_gap 15, stop_loss_gap 31
- fox: stop_loss_gap 38, stop_loss 142, max_hold 84, take_profit 81, take_profit_gap 19, eop 1
- bear: 
- bull: stop_loss_gap 7, take_profit_gap 1, stop_loss 38, max_hold 27, take_profit 6, eop 3
- hawk: stop_loss_gap 21, max_hold 61, take_profit 29, take_profit_gap 7, stop_loss 95

