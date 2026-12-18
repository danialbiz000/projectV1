# Backtest — 2026-12-09

Period **2023-12-10 → 2026-12-09** · 25 symbols · data: yahoo · capital $10000 · LONG ONLY
Costs (realistic mode): slippage 5 bps/side, commission 0 bps, short borrow 30 bps/yr.
Benchmark buy-and-hold SPY: return 57.66%, CAGR 16.48%, max DD 19%, Sharpe 0.756.

> Historical simulation, not live results. The universe is chosen today (survivorship bias).

| Strategy | Return | CAGR | Max DD | Sharpe | Win | PF | Trades | Legacy return |
|---|---|---|---|---|---|---|---|---|
| Momentum — 12-1 Factor (momentum) | 95% | 25.08% | 27.77% | 0.853 | 49.4% | 1.559 | 77 | — |
| RSI — Oversold Bounce (rsi) | 60.43% | 17.16% | 24.45% | 0.788 | 50.1% | 1.237 | 341 | — |
| Owl — Mean Reversion (owl) | 54.17% | 15.61% | 22.84% | 0.7 | 50.1% | 1.196 | 411 | — |
| MACD — Momentum Cross (macd) | 25.7% | 7.96% | 28.91% | 0.296 | 49.4% | 1.147 | 160 | — |
| Bollinger — Band Reversion (bb) | 20.13% | 6.34% | 18.93% | 0.203 | 44.1% | 1.108 | 370 | — |
| Fox — Contrarian (fox) | 14.02% | 4.49% | 23.91% | 0.088 | 45.6% | 1.062 | 353 | — |
| Bear — Death Cross (bear) | 0% | 0% | 0% | 0 | 0% | 0 | 0 | — |
| Hawk — Breakout Momentum (hawk) | -14.37% | -5.07% | 33.87% | -0.522 | 40% | 0.913 | 215 | — |
| Bull — Golden Cross (bull) | -13.28% | -4.66% | 23.84% | -0.572 | 42% | 0.839 | 81 | — |

## Red flags

**momentum**
- [HIGH] max drawdown 27.77% (> 20%)
- [MEDIUM] 15 stops gapped through (worst -13.3% vs stop -8%)

**rsi**
- [HIGH] max drawdown 24.45% (> 20%)
- [HIGH] 27 stops gapped through (worst -12.7% vs stop -4%)

**owl**
- [HIGH] max drawdown 22.84% (> 20%)
- [MEDIUM] CAGR 15.61% below buy-and-hold 16.48%
- [HIGH] 24 stops gapped through (worst -12.7% vs stop -4%)

**macd**
- [MEDIUM] Sharpe 0.296 (< 0.5)
- [HIGH] max drawdown 28.91% (> 20%)
- [MEDIUM] CAGR 7.96% below buy-and-hold 16.48%
- [MEDIUM] 14 stops gapped through (worst -9.2% vs stop -5%)

**bb**
- [MEDIUM] Sharpe 0.203 (< 0.5)
- [MEDIUM] CAGR 6.34% below buy-and-hold 16.48%
- [HIGH] 31 stops gapped through (worst -12.7% vs stop -3%)

**fox**
- [MEDIUM] Sharpe 0.088 (< 0.5)
- [HIGH] max drawdown 23.91% (> 20%)
- [MEDIUM] CAGR 4.49% below buy-and-hold 16.48%
- [HIGH] 36 stops gapped through (worst -12.7% vs stop -4%)

**bear**
- [MEDIUM] only 0 trades: too few to trust the statistics
- [HIGH] profit factor 0 < 1: loses money after costs
- [MEDIUM] Sharpe 0 (< 0.5)
- [MEDIUM] CAGR 0% below buy-and-hold 16.48%

**hawk**
- [HIGH] profit factor 0.913 < 1: loses money after costs
- [HIGH] Sharpe -0.522 (< 0.5)
- [HIGH] max drawdown 33.87% (> 20%)
- [MEDIUM] CAGR -5.07% below buy-and-hold 16.48%
- [HIGH] 20 stops gapped through (worst -17.0% vs stop -4%)

**bull**
- [HIGH] profit factor 0.839 < 1: loses money after costs
- [HIGH] Sharpe -0.572 (< 0.5)
- [HIGH] max drawdown 23.84% (> 20%)
- [MEDIUM] CAGR -4.66% below buy-and-hold 16.48%
- [MEDIUM] 6 stops gapped through (worst -9.3% vs stop -6%)

## Exit mix (realistic)

- momentum: take_profit 18, stop_loss 20, max_hold 17, stop_loss_gap 15, take_profit_gap 4, eop 3
- rsi: take_profit 73, max_hold 97, stop_loss 120, stop_loss_gap 27, take_profit_gap 22, eop 2
- owl: take_profit_gap 33, max_hold 118, take_profit 87, stop_loss 145, stop_loss_gap 24, eop 4
- macd: take_profit 27, stop_loss_gap 14, max_hold 55, stop_loss 54, take_profit_gap 7, eop 3
- bb: take_profit_gap 16, max_hold 82, stop_loss 160, take_profit 80, stop_loss_gap 31, eop 1
- fox: take_profit 80, stop_loss_gap 36, stop_loss 137, max_hold 81, take_profit_gap 17, eop 2
- bear: 
- hawk: take_profit 32, max_hold 64, stop_loss_gap 20, take_profit_gap 7, stop_loss 91, eop 1
- bull: take_profit 8, stop_loss 39, stop_loss_gap 6, max_hold 24, take_profit_gap 1, eop 3

