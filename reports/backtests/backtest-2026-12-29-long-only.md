# Backtest — 2026-12-29

Period **2023-12-30 → 2026-12-29** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 55.94%, CAGR 16.08%, max DD 19%, Sharpe 0.735.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 86.29% | 23.22% | 29.52% | 0.786 | 48.1% | 1.482 | 79 | — |
| RSI — Oversold Bounce (rsi) | 58.42% | 16.69% | 24.88% | 0.757 | 50% | 1.231 | 346 | — |
| Owl — Mean Reversion (owl) | 50.45% | 14.69% | 27.66% | 0.645 | 49.8% | 1.181 | 416 | — |
| MACD — Momentum Cross (macd) | 20.26% | 6.39% | 30.07% | 0.201 | 48.1% | 1.122 | 160 | — |
| Bollinger — Band Reversion (bb) | 17.42% | 5.54% | 22.04% | 0.148 | 43.2% | 1.095 | 375 | — |
| Fox — Contrarian (fox) | 13.63% | 4.38% | 24.15% | 0.083 | 45.5% | 1.059 | 365 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Bull — Golden Cross (bull) | -13.97% | -4.92% | 26.7% | -0.583 | 43.2% | 0.829 | 81 | — |
| Hawk — Breakout Momentum (hawk) | -24.47% | -8.99% | 33.48% | -0.843 | 38% | 0.828 | 213 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 29.52% (> 20%)
- [MEDIUM] 14 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.88% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.66% (> 20%)
- [MEDIUM] CAGR 14.69% below buy-and-hold 16.08%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.201 (< 0.5)
- [HIGH] max drawdown 30.07% (> 20%)
- [MEDIUM] CAGR 6.39% below buy-and-hold 16.08%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.148 (< 0.5)
- [HIGH] max drawdown 22.04% (> 20%)
- [MEDIUM] CAGR 5.54% below buy-and-hold 16.08%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.083 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 4.38% below buy-and-hold 16.08%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 16.08%

**bull**
- [HIGH] profit factor 0.829 < 1: loses money after costs
- [HIGH] Sharpe -0.583 (< 0.5)
- [HIGH] max drawdown 26.7% (> 20%)
- [MEDIUM] CAGR -4.92% below buy-and-hold 16.08%
- [MEDIUM] 7 stops gapped through (worst -9.3% vs stop -6%)

**hawk**
- [HIGH] profit factor 0.828 < 1: loses money after costs
- [HIGH] Sharpe -0.843 (< 0.5)
- [HIGH] max drawdown 33.48% (> 20%)
- [MEDIUM] CAGR -8.99% below buy-and-hold 16.08%
- [HIGH] 21 stops gapped through (worst -17.0% vs stop -4%)

## Exit mix (realistic)

- momentum: take_profit_gap 6, take_profit 15, stop_loss 24, max_hold 17, stop_loss_gap 14, eop 3
- rsi: stop_loss 122, take_profit 74, stop_loss_gap 29, max_hold 96, take_profit_gap 22, eop 3
- owl: take_profit 89, take_profit_gap 34, max_hold 116, stop_loss 150, stop_loss_gap 25, eop 2
- macd: stop_loss 57, take_profit_gap 6, stop_loss_gap 14, max_hold 54, take_profit 26, eop 3
- bb: stop_loss 166, max_hold 80, take_profit 83, take_profit_gap 15, stop_loss_gap 31
- fox: stop_loss_gap 38, stop_loss 142, max_hold 82, take_profit 81, take_profit_gap 19, eop 3
- bear: 
- bull: stop_loss_gap 7, take_profit_gap 1, stop_loss 38, max_hold 27, take_profit 6, eop 2
- hawk: stop_loss_gap 21, max_hold 61, take_profit 29, take_profit_gap 7, stop_loss 94, eop 1

