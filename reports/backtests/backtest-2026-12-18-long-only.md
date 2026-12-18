# Backtest — 2026-12-18

Period **2023-12-19 → 2026-12-18** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 53.94%, CAGR 15.53%, max DD 19%, Sharpe 0.698.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| RSI — Oversold Bounce (rsi) | 58.5% | 16.67% | 24.56% | 0.761 | 49.9% | 1.23 | 345 | — |
| Owl — Mean Reversion (owl) | 50.84% | 14.75% | 27.61% | 0.647 | 49.8% | 1.177 | 418 | — |
| Momentum — 12-1 Factor (momentum) | 52.97% | 15.29% | 29.58% | 0.523 | 45.7% | 1.328 | 81 | — |
| MACD — Momentum Cross (macd) | 28.06% | 8.63% | 29.54% | 0.336 | 49.4% | 1.165 | 160 | — |
| Bollinger — Band Reversion (bb) | 16.66% | 5.29% | 22.03% | 0.132 | 43.4% | 1.09 | 376 | — |
| Fox — Contrarian (fox) | 13.09% | 4.2% | 24.15% | 0.072 | 45.3% | 1.057 | 362 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -15.57% | -5.51% | 32.67% | -0.564 | 39.3% | 0.901 | 214 | — |
| Bull — Golden Cross (bull) | -16.73% | -5.94% | 23.27% | -0.652 | 43.2% | 0.791 | 81 | — |

## Red flags

**rsi**
- [HIGH] max drawdown 24.56% (> 20%)
- [HIGH] 29 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 27.61% (> 20%)
- [MEDIUM] CAGR 14.75% below buy-and-hold 15.53%
- [HIGH] 25 stops gapped through (worst -12.7% vs stop -4%)

**momentum**
- [HIGH] max drawdown 29.58% (> 20%)
- [MEDIUM] CAGR 15.29% below buy-and-hold 15.53%
- [MEDIUM] 14 stops gapped through (worst -13.3% vs stop -8%)

**macd**
- [MEDIUM] Sharpe 0.336 (< 0.5)
- [HIGH] max drawdown 29.54% (> 20%)
- [MEDIUM] CAGR 8.63% below buy-and-hold 15.53%
- [MEDIUM] 13 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.132 (< 0.5)
- [HIGH] max drawdown 22.03% (> 20%)
- [MEDIUM] CAGR 5.29% below buy-and-hold 15.53%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.072 (< 0.5)
- [HIGH] max drawdown 24.15% (> 20%)
- [MEDIUM] CAGR 4.2% below buy-and-hold 15.53%
- [HIGH] 38 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 15.53%

**hawk**
- [HIGH] profit factor 0.901 < 1: loses money after costs
- [HIGH] Sharpe -0.564 (< 0.5)
- [HIGH] max drawdown 32.67% (> 20%)
- [MEDIUM] CAGR -5.51% below buy-and-hold 15.53%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.791 < 1: loses money after costs
- [HIGH] Sharpe -0.652 (< 0.5)
- [HIGH] max drawdown 23.27% (> 20%)
- [MEDIUM] CAGR -5.94% below buy-and-hold 15.53%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- rsi: max_hold 96, stop_loss 122, take_profit 73, stop_loss_gap 29, take_profit_gap 22, eop 3
- owl: take_profit 89, max_hold 118, take_profit_gap 33, stop_loss 150, stop_loss_gap 25, eop 3
- momentum: stop_loss 26, take_profit_gap 6, take_profit 14, max_hold 18, stop_loss_gap 14, eop 3
- macd: take_profit 29, max_hold 56, stop_loss 54, take_profit_gap 5, stop_loss_gap 13, eop 3
- bb: max_hold 80, stop_loss 166, take_profit 80, take_profit_gap 15, stop_loss_gap 31, eop 4
- fox: stop_loss_gap 38, stop_loss 141, max_hold 81, take_profit 81, take_profit_gap 19, eop 2
- bear: 
- hawk: stop_loss 93, max_hold 63, take_profit 31, stop_loss_gap 20, take_profit_gap 7
- bull: stop_loss 39, stop_loss_gap 6, max_hold 25, take_profit_gap 1, take_profit 7, eop 3

