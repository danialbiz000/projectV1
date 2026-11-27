'use strict';
// Macro calendar + blackout window (risk register L10).
// Around high-impact US releases (CPI, NFP, FOMC...) prices gap and stops fill far from their level.
// The AutoTrader opens nothing new from BEFORE_MIN before such an event to AFTER_MIN after it.
// Exits, stops and position protection are never blocked.
// Source: Nasdaq's public economic calendar (times are US Eastern). No key needed.

const HIGH_IMPACT = [
  /\bCPI\b/i, /\bPPI\b/i,
  /Nonfarm Payrolls/i, /Unemployment Rate/i, /Average Hourly Earnings/i,
  /Fed Interest Rate Decision/i, /FOMC Statement/i, /FOMC Press Conference/i, /FOMC Meeting Minutes/i,
  /Fed Chair\b.*Speaks/i, /\bPowell\b/i,
  /\bGDP\b/i,                         // "GDPNow" does not match (no word boundary after GDP)
  /\bPCE\b/i, /Retail Sales/i,
  /ISM Manufacturing PMI/i, /ISM Non-Manufacturing PMI/i, /ISM Services PMI/i,
  /JOLT/i,
];
const MEDIUM_IMPACT = [/Initial Jobless Claims/i, /Michigan Consumer Sentiment/i, /Durable Goods Orders/i, /ADP Nonfarm/i,
  /Conference Board Consumer Confidence/i, /Core Retail Sales/i];

function impactOf(name) {
  if (HIGH_IMPACT.some((r) => r.test(name)) && !/GDPNow|Bill Auction|Bond Auction|Dallas Fed|Cleveland Fed|Fed (Vice Chair|Governor|Member)/i.test(name)) return 'high';
  if (MEDIUM_IMPACT.some((r) => r.test(name))) return 'medium';
  return 'low';
}

// UTC offset (minutes) of America/New_York at a given instant.
function nyOffsetMin(date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(date);
  const g = (t) => +parts.find((p) => p.type === t).value;
  const asUtc = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'));
  return Math.round((asUtc - date.getTime()) / 60000);
}

// "2026-12-10" + "14:00" (New York) -> Date
function nyToDate(day, hhmm) {
  const [y, m, d] = day.split('-').map(Number);
  const [hh, mm] = hhmm.split(':').map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, hh, mm));
  return new Date(guess.getTime() - nyOffsetMin(guess) * 60000);
}

// Nasdaq rows for one day -> events. Rows without a clock time ("24H", "Tentative") are skipped.
function parseNasdaqDay(day, rows, { country = 'United States' } = {}) {
  const out = [];
  for (const r of rows || []) {
    if (country && r.country !== country) continue;
    const t = String(r.gmt || '').trim();
    const hm = t.match(/^(\d{1,2}):(\d{2})$/);
    if (!hm || +hm[1] > 23 || +hm[2] > 59) continue;          // "24H", "Tentative", garbage: skipped, never thrown
    const name = String(r.eventName || '').replace(/\s+/g, ' ').trim();
    const clean = (v) => { const s = String(v ?? '').replace(/&nbsp;/g, '').trim(); return s || null; };
    out.push({ name, country: r.country, at: nyToDate(day, t.padStart(5, '0')).toISOString(), day, timeET: t.padStart(5, '0'),
      impact: impactOf(name), actual: clean(r.actual), consensus: clean(r.consensus), previous: clean(r.previous) });
  }
  return out;
}

// The high-impact event whose window contains `now`, or null.
// Releases before the 09:30 open (CPI, NFP at 08:30) hit prices at the open, so their window
// also covers the first `afterMin` minutes of the session.
function blackoutAt(events, now = new Date(), beforeMin = 30, afterMin = 30) {
  const t = now.getTime();
  let hit = null;
  for (const e of events || []) {
    if (e.impact !== 'high') continue;
    const at = Date.parse(e.at);
    let end = at + afterMin * 60000;
    if (e.day && e.timeET && e.timeET < '09:30') end = Math.max(end, nyToDate(e.day, '09:30').getTime() + afterMin * 60000);
    if (t >= at - beforeMin * 60000 && t <= end) {
      if (!hit || Math.abs(at - t) < Math.abs(Date.parse(hit.at) - t)) hit = e;
    }
  }
  return hit;
}

function nyDay(date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

class MacroCalendar {
  constructor({ fetchImpl = globalThis.fetch, days = 7, beforeMin = 30, afterMin = 30, enabled = true, log = () => {} } = {}) {
    Object.assign(this, { fetchImpl, days, beforeMin, afterMin, enabled, log });
    this.events = [];
    this.status = { ok: false, lastFetch: null, error: null, daysLoaded: 0 };
  }

  async fetchDay(day) {
    const res = await this.fetchImpl(`https://api.nasdaq.com/api/calendar/economicevents?date=${day}`, {
      headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0 (Nexus macro calendar)' },
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = await res.json();
    return parseNasdaqDay(day, j?.data?.rows || []);
  }

  async refresh(now = new Date()) {
    if (this.refreshing) return this.status;              // never stack refreshes
    this.refreshing = true;
    try { return await this._refresh(now); } finally { this.refreshing = false; }
  }

  // Calendar missing or older than maxAgeH: the blackout is effectively off and the owner must know.
  stale(now = new Date(), maxAgeH = 3) {
    if (!this.enabled) return false;
    return !this.status.ok || !this.status.lastFetch || now - Date.parse(this.status.lastFetch) > maxAgeH * 3600000;
  }

  async _refresh(now) {
    const all = [], errors = [];
    let loaded = 0;
    for (let i = -1; i < this.days; i++) {               // yesterday too, for the "after" window across midnight
      const day = nyDay(new Date(now.getTime() + i * 86400000));
      try { all.push(...(await this.fetchDay(day))); loaded++; } catch (e) { errors.push(`${day}: ${e.message}`); }
    }
    if (loaded) this.events = all.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    this.status = { ok: loaded > 0, lastFetch: now.toISOString(), error: errors.length ? errors.slice(0, 3).join('; ') : null, daysLoaded: loaded };
    if (errors.length) this.log(`Macro calendar: ${errors.length} day(s) failed — ${this.status.error}`);
    return this.status;
  }

  // Event blocking new entries right now (null = free to trade). Fails open: if the calendar
  // could not be loaded the bot still trades, and the status says so.
  hold(now = new Date()) {
    return this.enabled ? blackoutAt(this.events, now, this.beforeMin, this.afterMin) : null;
  }

  upcoming(now = new Date(), { impact = ['high', 'medium'], limit = 12 } = {}) {
    const t = now.getTime() - this.afterMin * 60000;
    return this.events.filter((e) => Date.parse(e.at) >= t && impact.includes(e.impact)).slice(0, limit);
  }

  publicState(now = new Date()) {
    const h = this.hold(now);
    return { enabled: this.enabled, beforeMin: this.beforeMin, afterMin: this.afterMin, ...this.status,
      hold: h ? { name: h.name, at: h.at } : null, upcoming: this.upcoming(now) };
  }
}

module.exports = { MacroCalendar, parseNasdaqDay, blackoutAt, impactOf, nyToDate, HIGH_IMPACT };
