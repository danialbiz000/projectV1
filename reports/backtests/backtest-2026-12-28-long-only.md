# Backtest — 2026-12-28

Period **2023-12-29 → 2026-12-28** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 55%, CAGR 15.84%, max DD 19%, Sharpe 0.73.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 56.91% | 16.32% | 24.78% | 0.737 | 49.6% | 1.227 | 347 | — |
| Owl — Mean Reversion (owl) | 50.44% | 14.69% | 27.66% | 0.644 | 49.8% | 1.181 | 416 | — |
| Momentum — 12-1 Factor (momentum) | 61.1% | 17.35% | 28.82% | 0.597 | 47.5% | 1.375 | 80 | — |
| MACD — Momentum Cross (macd) | 33.85% | 10.28% | 30.14% | 0.434 | 49.7% | 1.187 | 161 | — |
| Bollinger — Band Reversion (bb) | 17.45% | 5.54% | 22.04% | 0.149 | 43.2% | 1.095 | 375 | — |
| Fox — Contrarian (fox) | 14.01% | 4.5% | 24.15% | 0.09 | 45.5% | 1.061 | 365 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -13.75% | -4.84% | 26.7% | -0.577 | 43.2% | 0.831 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -24.26% | -8.9% | 33.48% | -0.837 | 38.5% | 0.83 | 213 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.78% (> 20%)
- [HIGH] 30 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 14.69% below buy-and-hold 15.84%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 28.82% (> 20%)
- [MEDIUM] 15 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.434 (< 0.5)
- [HIGH] max drawdown 30.14% (> 20%)
- [MEDIUM] CAGR 10.28% below buy-and-hold 15.84%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.149 (< 0.5)
- [HIGH] max drawdown 22.04% (> 20%)
- [MEDIUM] CAGR 5.54% below buy-and-hold 15.84%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.09 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 4.5% below buy-and-hold 15.84%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.84%

**bull**
- [HIGH] profit factor 0.831 < 1: loses money after costs
- [HIGH] Sharpe -0.577 (< 0.5)
- [HIGH] max drawdown 26.7% (> 20%)
- [MEDIUM] CAGR -4.84% below buy-and-hold 15.84%
- [MEDIUM] 7 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.83 < 1: loses money after costs
- [HIGH] Sharpe -0.837 (< 0.5)
- [HIGH] max drawdown 33.48% (> 20%)
- [MEDIUM] CAGR -8.9% below buy-and-hold 15.84%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- rsi: stop_loss_gap 30, stop_loss 123, take_profit 74, max_hold 94, take_profit_gap 22, eop 4
- owl: take_profit 89, take_profit_gap 34, max_hold 116, stop_loss 150, stop_loss_gap 25, eop 2
- momentum: take_profit 15, stop_loss 25, stop_loss_gap 15, take_profit_gap 5, max_hold 17, eop 3
- macd: take_profit 28, stop_loss 56, take_profit_gap 6, stop_loss_gap 14, max_hold 54, eop 3
- bb: stop_loss 166, max_hold 79, take_profit 83, take_profit_gap 15, stop_loss_gap 31, eop 1
- fox: stop_loss_gap 38, stop_loss 142, max_hold 81, take_profit 81, take_profit_gap 19, eop 4
- bear: 
- bull: stop_loss_gap 7, take_profit_gap 1, stop_loss 38, max_hold 27, take_profit 6, eop 2
- hawk: stop_loss_gap 21, max_hold 61, take_profit 29, take_profit_gap 7, stop_loss 94, eop 1

