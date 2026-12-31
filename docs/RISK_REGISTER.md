# Nexus — Risk register

Single source of truth for known weaknesses of the trading system. Maintained by the agents in
`.claude/agents/` (see `docs/AGENTS.md`). Each item has an ID, a severity, an owner agent and a status.

Status values: `open` → `fix-proposed` (patch on a branch, waiting for the owner's approval) →
`fixed` (merged + verified by a backtest or a test) → `accepted` (owner consciously keeps the risk).

Severity: **critical** (can lose a large share of the account), **high**, **medium**, **low**.

> Rule: agents may propose fixes, never merge them, never enable live trading, never place orders.

---

## Live AutoTrader (`server.js`, AT)

| ID | Severity | Status | Owner | Finding | Proposed fix |
|----|----------|--------|-------|---------|--------------|
| L1 | critical | merged #13 — verify on paper | risk-guardian | BUY/SHORT orders are `oto` with **take profit only** — no stop loss at the broker (`server.js`, "No bracket stop_loss"). If the server is down, asleep or crashes, positions have no protection at all; gaps of −10…−17% overnight were observed in the backtest. | Use `order_class: 'bracket'` with a broker-side **catastrophic stop** (e.g. 1.5 × adaptive SL). AI review can still exit earlier. |
| L2 | critical | merged #13 — verify on paper | risk-guardian | Emergency close only at **2.2 × adaptive SL**; adaptive SL is capped at 25% → a position can lose up to **−55%** before the hard stop. | Cap the hard stop (e.g. min(2.2×SL, 15%)) and enforce it at the broker (L1). |
| L3 | high | open | risk-guardian | AI position review has a **2-day cooldown** per symbol. The emergency close is checked every cycle, but between the review zone (−SL×reviewPct) and the hard stop (−2.2×SL) a losing position can drift for 2 days with no decision. | Re-review if the loss deepened by ≥ 0.5×SL since the last review; shorten the cooldown in RISK-OFF. |
| L4 | high | open | risk-guardian | Review can **ADD** to a losing position (averaging down, max 1 per position). | Disable ADD on positions below −SL, or require the regime to be RISK-ON and the backtest to support it. |
| L5 | high | merged #17 — verify on paper | risk-guardian | Sizing uses `buyingPower * 0.95`; Alpaca buying power includes **margin (2×–4×)**. 20 positions × 15% = up to 300% gross exposure. | Cap gross exposure at 100% of equity (sum of position market values ≤ equity) unless explicitly allowed. |
| L6 | high | merged #13 — verify on paper | backtest-analyst | `allowShort: true`. In the 3-year realistic backtest **every strategy lost money on the short side** (e.g. RSI −9.5% → +58% when long-only). | Default `allowShort: false`; re-enable only for a strategy whose short side is profitable out-of-sample. |
| L7 | medium | merged #17 — verify on paper | risk-guardian | Drawdown halt is measured from `sessionStartEquity` (start value), not from the **high-water mark**: after a +20% run the account can give back 35% before halting. | Track and persist peak equity; halt on drawdown from peak. |
| L8 | medium | open | paper-monitor | The live AT is AI-driven (Claude + Black-Scholes filter); the 9 backtest strategies **do not validate it**. Its only evidence is the paper account. | Compare paper P&L, hit rate and drawdown with expectations every week (paper-monitor). |
| L9 | low | open | risk-guardian | Multi-agent sizing: `riskPerTrade` is actually the **position size** (8–15% of capital per trade), not the risk. Virtual only today. | Rename / document; if agents ever trade real money, size by risk (stop distance). |
| L10 | high | merged #19 — verify on paper | risk-guardian | No awareness of the **macro calendar**: the AT can open positions minutes before CPI, NFP or an FOMC decision, when prices gap and stops fill far from their level. | Block new entries (BUY/SHORT/REPLACE/ADD) from 30 min before to 30 min after high-impact US releases (pre-open releases: until 30 min after the open); never block exits. Source: Nasdaq economic calendar, refreshed hourly; fails open with the error in `/api/autotrader/macro`. |

## Strategies (backtest, `lib/backtest/engine.js`)

Baseline: realistic backtest 2023-11-27 → 2026-11-26, 25 large caps, Yahoo daily data, 5 bps slippage/side.
Benchmark buy-and-hold SPY: **+57.6%**, CAGR 16.5%, max DD 19.0%, Sharpe 0.77.

| ID | Severity | Status | Owner | Finding |
|----|----------|--------|-------|---------|
| S1 | high | open | backtest-analyst | 7 of 9 strategies have profit factor < 1 after costs (long+short): hawk, fox, bull, bear, rsi, macd, bb. |
| S2 | high | open | backtest-analyst | Short side loses in all strategies that short (rsi, bb, fox, bear, macd). Long-only: rsi +58%, momentum +68%, macd +28%, bb +25%. |
| S3 | medium | open | backtest-analyst | No strategy beats SPY on a risk-adjusted basis: best are owl (Sharpe 0.77, DD 21%) and long-only rsi (0.76) / momentum (0.65, DD 29%). |
| S4 | high | open | backtest-analyst | Stops gap through: 4% stops realised down to **−17%** (hawk), −13% (owl, fox, macd). Daily-bar stops are not a hard limit. |
| S5 | high | open | backtest-analyst | Out-of-sample check 2018–2022 (SPY +42.8%, Sharpe 0.24, DD 34%): **owl −13.7%** and **rsi long-only −25%** — the two best recent strategies don't survive another regime. Only **momentum long-only** is good in both periods (+158%, Sharpe 0.64 / +68%, Sharpe 0.65); macd long-only mixed (+101% / +28%). Shorts lose in both periods. Universe still chosen today (survivorship bias). Reports: `reports/backtests/backtest-oos-2018-2022*.md`. |
| S6 | medium | open | backtest-analyst | Hawk "volume spike" is just `v > previous v` (true ~50% of days) — not a real volume filter. |

## Backtest engine

| ID | Severity | Status | Owner | Finding |
|----|----------|--------|-------|---------|
| B1 | high | fixed | backtest-analyst | Legacy engine checked stops/targets on the **close only** and had **no costs**; it overstated returns by up to 40 points (macd, hawk, fox). Realistic mode (intrabar stops, gaps, slippage, borrow, equity sizing, warm-up) is now the default; legacy kept for comparison (`test/backtest-engine.test.js` proves it is identical to the old code). |
| B2 | medium | fixed | backtest-analyst | No warm-up history: long lookbacks (momentum = 253 bars) spent most of the period without signals. Realistic mode fetches warm-up bars before `start`. |

---

## Log

- 2026-12-23 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.717 (was 0.70); rsi realistic PF 0.966 still < 1; long-only rsi 0.747 still above SPY; no threshold crossed. Yahoo returned an empty 22/12 close (bar skipped).
- 2026-12-18 — Daily: no new code in `main` (last merge 30/11); tests OK. SPY Sharpe 0.698 (was 0.687). macd realistic Sharpe −1.179 → −1.542 (−0.36, degradation flag, one-day window shift); rsi PF 0.982 still < 1; no HIGH flag crossed; long-only rsi 0.761 still above SPY.
- 2026-12-11 — Daily: no new code in `main`; tests OK. SPY +0.25%, Sharpe 0.686. momentum fell on a flat day (realistic Sharpe 0.542→0.442, long-only 0.809→0.692, now only 0.006 above SPY); rsi long-only 0.758 still above SPY; owl 0.623 best realistic. long-only macd Sharpe −0.134; no max DD up by more than 1 point; no threshold crossed.
- 2026-12-10 — Daily: no new code in `main`; tests OK. SPY −2.9% on the day, Sharpe 0.690 (was 0.756). momentum long-only 0.809 and rsi long-only 0.757 still above SPY; owl 0.624 best realistic, its max DD up to 25.04% (+2.2, new low on today's drop); long-only macd DD 29.86% (+0.95). Largest Sharpe move owl −0.076; no threshold crossed.
- 2026-12-09 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.756 (flat day). momentum long-only 0.853 and rsi long-only 0.788 still above SPY; owl 0.700 best realistic. All Sharpe moves < 0.04 (largest bb −0.034), all max DDs unchanged; no threshold crossed.
- 2026-12-08 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.756 (up day). momentum long-only 0.858 and rsi long-only 0.805 still above SPY; owl 0.706 best realistic. Largest moves: bull −0.136, hawk −0.109, bb +0.108 (DD 21.86%, −1.7); no threshold crossed.
- 2026-12-07 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.755 (down day). momentum long-only 0.861 now above SPY (was 0.672), rsi long-only 0.795 still above; owl 0.683. Big Sharpe jumps from the window shift (macd +0.54, hawk +0.41, momentum +0.19); bb realistic DD 23.51% (+2.5); no threshold crossed.
- 2026-12-04 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.790 (down day). rsi long-only 0.796 now just above SPY (because SPY fell); next: owl 0.710, momentum long-only 0.672. Largest moves: hawk Sharpe −0.200, momentum −0.135; no threshold crossed.
- 2026-12-03 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.822; no strategy beats it (best: momentum long-only 0.797, rsi long-only 0.791, owl 0.738). All metrics within ±0.03 Sharpe of 02/12; no threshold crossed.
- 2026-12-02 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.822; no strategy beats it (best: momentum long-only 0.806, rsi long-only 0.784, owl 0.758). All metrics within ±0.04 Sharpe of 01/12; no threshold crossed.
- 2026-12-01 — Daily: no new code in `main`; tests OK. SPY Sharpe 0.824; no strategy beats it (best: momentum long-only 0.814, rsi long-only 0.768, owl 0.758). bb realistic DD 21.64% (still > 20%, improving); no threshold crossed.
- 2026-11-30 — Daily: L10 macro blackout merged in #19 (risk-guardian check OK: only blocks BUY/SHORT/REPLACE/ADD, exits untouched, `/api/autotrader/macro` behind the global `/api` auth; fails open if the calendar is down). bb realistic max DD 23.67% (> 20%, new HIGH flag; Sharpe −0.566). SPY Sharpe 0.795; no strategy beats it (best: rsi long-only 0.776, momentum long-only 0.763).
- 2026-11-27 — Daily (run di prova): L5+L7 merged in #17, risk-guardian check on the changed `server.js` parts OK (close endpoint behind auth, validated before cancelling stops). Owl Sharpe 0.768 now below SPY 0.799 (realistic and long-only).
- 2026-11-26 — S5: out-of-sample 2018–2022 run; owl/rsi not robust, momentum long-only robust, shorts lose in both periods.
- 2026-11-26 — L5+L7 fix proposed on `claude/risk-limits-l5-l7`: gross exposure capped at 1× equity (`NEXUS_MAX_GROSS_EXPOSURE`), drawdown halt from the persisted peak.
- 2026-11-26 — L1, L2, L6 merged in #13; dashboard close fixed in #15. Status stays 'verify on paper' until paper-monitor confirms every position has a broker stop.
- 2026-11-26 — L1+L2 fix proposed on `risk/L1-L2-broker-stop`: bracket entries with a GTC broker stop at min(2.2×SL, 15%), `ensureProtectiveStops` each cycle (also when halted), open TP/stop legs cancelled before every close.
- 2026-11-26 — L6 fix proposed on `risk/L6-shorts-off`: `allowShort: false` by default, one-time switch-off for saved states.
- 2026-11-26 — register created from the first full analysis (realistic backtest + code review). Reports: `reports/backtests/backtest-2026-11-26.md`, `reports/backtests/backtest-2026-11-26-long-only.md`.

- 2026-12-14 — Daily: backtest 14/12 (finestra 2023-12-15 → 2026-12-14, SPY Sharpe 0.641 da 0.686 al 11/12). Nuovo HIGH solo long: bb drawdown 20.86%. Owl Sharpe 0.589 (non più 0.77 citato in S3). L10 confermato merged #19 (nessun codice nuovo su main dal 30/11). Report: reports/backtests/backtest-2026-12-14.md.
- 2026-12-15 — Daily: backtest 15/12 (finestra 2023-12-16 → 2026-12-15, SPY Sharpe 0.602 da 0.641 al 14/12). Nessun codice nuovo su main (ultimo 30/11). Soglia superata: rsi realistico profit factor 1.003 → 0.996 (sotto 1). Nessun'altra soglia superata; S1 invariato (7 strategie su 9 con PF < 1). Report: reports/backtests/backtest-2026-12-15.md, reports/daily/daily-2026-12-15.md.
- 2026-12-16 — Daily: backtest 16/12 (finestra 2023-12-17 → 2026-12-16, SPY Sharpe 0.624 da 0.602 al 15/12). Nessun codice nuovo su main (ultimo 30/11). Soglia ancora superata: rsi realistico profit factor 0.996 → 0.997 (sotto 1, secondo giorno). Nessuna nuova soglia superata. Report: reports/backtests/backtest-2026-12-16.md, reports/daily/daily-2026-12-16.md.
- 2026-12-17 — Daily: backtest 17/12 (finestra 2023-12-18 → 2026-12-17, SPY Sharpe 0.687 da 0.624 al 16/12). Nessun codice nuovo su main (ultimo 30/11). Soglia ancora superata: rsi realistico profit factor 0.997 → 0.996 (sotto 1, terzo giorno). Nessuna nuova soglia superata; le strategie realistiche perdono distacco da SPY per la sola salita del benchmark. Report: reports/backtests/backtest-2026-12-17.md, reports/daily/daily-2026-12-17.md.
- 2026-12-21 — Daily: backtest 21/12 (finestra 2023-12-22 → 2026-12-21, SPY Sharpe 0.717 da 0.698 al 18/12). Nuovo codice su main: L1 controllo stop al boot (#25), revisione risk-guardian OK (nessun guardrail indebolito, sul paper da verificare). Nessuna soglia superata; nessun nuovo flag HIGH. rsi realistico PF 0.982 → 0.968 (sotto 1 dal 15/12). Report: reports/backtests/backtest-2026-12-21.md, reports/daily/daily-2026-12-21.md.
- 2026-12-22 — Daily: backtest 22/12 (finestra 2023-12-23 → 2026-12-22, SPY Sharpe 0.700 da 0.717 al 21/12). Nessun codice nuovo su main (ultimo 20/12, #25). Nessuna soglia superata; nessun nuovo flag HIGH. rsi realistico PF 0.968 → 0.965 (sotto 1 dal 15/12, condizione nota); rsi long-only Sharpe 0.742 (batte SPY). Report: reports/backtests/backtest-2026-12-22.md, reports/daily/daily-2026-12-22.md.
- 2026-12-24 — Daily: backtest 24/12 (finestra 2023-12-25 → 2026-12-24, SPY Sharpe 0.731 da 0.717 al 23/12). Nessun codice nuovo su main (ultimo 20/12, #25). Nessuna soglia superata; nessun nuovo flag HIGH. rsi realistico PF 0.966 → 0.970 (sotto 1 dal 15/12, condizione nota); rsi long-only Sharpe 0.766 (batte SPY). Report: reports/backtests/backtest-2026-12-24.md, reports/daily/daily-2026-12-24.md.
- 2026-12-28 — Daily: backtest 28/12 (finestra 2023-12-29 → 2026-12-28, SPY Sharpe 0.730 da 0.731 al 24/12). Nuovo codice su main: #27 agenti virtuali, revisione risk-guardian OK (nessun nuovo percorso di ordini, nessun limite allentato). Nessuna soglia superata; nessun nuovo flag HIGH. hawk realistico Sharpe −0.571 → −0.837 (−0.27, sotto la soglia di 0.3); rsi realistico PF 0.970 → 0.968 (sotto 1 dal 15/12, condizione nota); rsi long-only Sharpe 0.737 (batte SPY di 0.007). Report: reports/backtests/backtest-2026-12-28.md, reports/daily/daily-2026-12-28.md.
- 2026-12-29 — Daily: backtest 29/12 (finestra 2023-12-30 → 2026-12-29, SPY Sharpe 0.735 da 0.730 al 28/12). Nessun codice nuovo su main (ultimo 27/12, #26). Nessun peggioramento oltre soglia; nessun nuovo flag HIGH. momentum long-only Sharpe 0.597 → 0.786 (torna sopra SPY) e macd realistico −1.272 → −1.524 (−0.25, sotto la soglia di 0.3): effetto della data di inizio, verificato (stessa fine, inizio 29/12/2023: momentum long-only 0.595, macd −1.277). rsi realistico PF 0.968 → 0.988 (sotto 1 dal 15/12, condizione nota); rsi long-only 0.757 (batte SPY). Report: reports/backtests/backtest-2026-12-29.md, reports/daily/daily-2026-12-29.md.
- 2026-12-30 — Daily: AZIONE RICHIESTA. `npm test` fallito su main (test/agents.test.js:106, intermittente 9/40: ID duplicato in spawnAgent, solo agenti virtuali); correzione in PR #29. Backtest 30/12 (finestra 2023-12-31 → 2026-12-30, SPY Sharpe 0.715 da 0.735): nessuna soglia superata, nessun nuovo flag HIGH; rsi realistico PF 0.986 (sotto 1 dal 15/12, condizione nota). Report: reports/backtests/backtest-2026-12-30.md, reports/daily/daily-2026-12-30.md.
- 2026-12-31 — Daily: AZIONE RICHIESTA. Test degli agenti ancora intermittente su main (10/60 fallimenti, `npm test` passato in questo giro); PR #29 non ancora unita. Backtest 31/12 (finestra 2024-01-01 → 2026-12-31, SPY Sharpe 0.696 da 0.715): nessuna soglia superata, nessun nuovo flag HIGH; rsi realistico PF 0.985 (sotto 1 dal 15/12, condizione nota). Report: reports/backtests/backtest-2026-12-31.md, reports/daily/daily-2026-12-31.md.
