'use strict';
// Tests for the macro blackout (risk register L10): calendar parsing, impact rules, time zones,
// the blackout window, fail-open behaviour, and where server.js applies it.
// Run: node test/macro-calendar.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { MacroCalendar, parseNasdaqDay, blackoutAt, impactOf, nyToDate } = require('../lib/macro/calendar');

// impact rules
{
  for (const n of ['CPI', 'Core CPI (MoM)', 'Nonfarm Payrolls', 'Unemployment Rate', 'Fed Interest Rate Decision',
    'FOMC Statement', 'FOMC Press Conference', 'GDP (QoQ)', 'Core PCE Price Index (YoY)', 'Retail Sales (MoM)',
    'ISM Manufacturing PMI', 'ISM Non-Manufacturing PMI', 'JOLTs Job Openings', 'PPI (MoM)', 'Fed Chair Powell Speaks'])
    assert.strictEqual(impactOf(n), 'high', n);
  for (const n of ['Atlanta Fed GDPNow', '4-Week Bill Auction', 'Crude Oil Inventories', 'Existing Home Sales', 'Fed Goolsbee Speaks'])
    assert.notStrictEqual(impactOf(n), 'high', n);
  assert.strictEqual(impactOf('Initial Jobless Claims'), 'medium');
  assert.notStrictEqual(impactOf('Dallas Fed PCE'), 'high', 'regional Fed series are not the PCE release');
  assert.strictEqual(parseNasdaqDay('2026-12-15', [{ gmt: '99:99', country: 'United States', eventName: 'CPI' }]).length, 0, 'bad time skipped, not thrown');
  console.log('✓ L10: high-impact list (CPI, NFP, FOMC, GDP, PCE, ISM...) and no false highs (GDPNow, auctions)');
}

// New York time → UTC, across daylight saving time
{
  assert.strictEqual(nyToDate('2026-12-10', '14:00').toISOString(), '2026-12-10T19:00:00.000Z');   // EST, UTC-5
  assert.strictEqual(nyToDate('2026-07-15', '08:30').toISOString(), '2026-07-15T12:30:00.000Z');   // EDT, UTC-4
  assert.strictEqual(nyToDate('2026-03-09', '08:30').toISOString(), '2026-03-09T12:30:00.000Z');   // day after the switch
  console.log('✓ L10: event times converted from New York time to UTC, DST included');
}

// parsing Nasdaq rows
const rows = [
  { gmt: '08:30', country: 'United States', eventName: 'Core CPI (MoM)', actual: '&nbsp;', consensus: '0.3%', previous: '0.2%' },
  { gmt: '10:00', country: 'United States', eventName: 'Existing Home Sales', actual: '', consensus: '', previous: '' },
  { gmt: '24H', country: 'United States', eventName: 'Holiday', actual: '', consensus: '', previous: '' },
  { gmt: '08:30', country: 'Canada', eventName: 'CPI (MoM)', actual: '', consensus: '', previous: '' },
];
const events = parseNasdaqDay('2026-12-15', rows);
{
  assert.strictEqual(events.length, 2, 'only US rows with a clock time');
  assert.deepStrictEqual(events.map((e) => e.impact), ['high', 'low']);
  assert.strictEqual(events[0].at, '2026-12-15T13:30:00.000Z');
  assert.strictEqual(events[0].actual, null, '&nbsp; becomes null');
  assert.strictEqual(events[0].consensus, '0.3%');
  console.log('✓ L10: Nasdaq calendar rows parsed (US only, all-day rows skipped)');
}

// blackout window
{
  const at = Date.parse(events[0].at);
  const t = (min) => new Date(at + min * 60000);
  assert.strictEqual(blackoutAt(events, t(-31), 30, 30), null, '31 min before: free');
  assert.strictEqual(blackoutAt(events, t(-30), 30, 30).name, 'Core CPI (MoM)', '30 min before: blocked');
  assert.ok(blackoutAt(events, t(0), 30, 30), 'at release: blocked');
  assert.ok(blackoutAt(events, t(30), 30, 30), '30 min after: blocked');
  // 08:30 release: the window runs to 30 min after the 09:30 open (10:00 New York = 15:00 UTC in December)
  assert.ok(blackoutAt(events, new Date('2026-12-15T14:45:00Z'), 30, 30), 'pre-open release: first 30 min of the session blocked');
  assert.strictEqual(blackoutAt(events, new Date('2026-12-15T15:01:00Z'), 30, 30), null, 'free from 10:01 New York');
  const fomc = parseNasdaqDay('2026-12-10', [{ gmt: '14:00', country: 'United States', eventName: 'Fed Interest Rate Decision' }]);
  assert.ok(blackoutAt(fomc, new Date('2026-12-10T19:30:00Z'), 30, 30), 'FOMC: 30 min after blocked');
  assert.strictEqual(blackoutAt(fomc, new Date('2026-12-10T19:31:00Z'), 30, 30), null, 'FOMC: 31 min after free');
  const home = Date.parse(events[1].at);
  assert.strictEqual(blackoutAt([events[1]], new Date(home), 30, 30), null, 'low-impact events never block');
  console.log('✓ L10: entries blocked 30 min before → 30 min after a high-impact release (pre-open releases: until 30 min after the open)');
}

// calendar object: refresh, hold, fail-open, disabled
(async () => {
  const fakeFetch = async (url) => {
    const day = url.match(/date=([\d-]+)/)[1];
    return { ok: true, json: async () => ({ data: { rows: day === '2026-12-15' ? rows : [] } }) };
  };
  const cal = new MacroCalendar({ fetchImpl: fakeFetch, days: 3 });
  const st = await cal.refresh(new Date('2026-12-15T12:00:00Z'));
  assert.ok(st.ok && st.daysLoaded === 4, 'yesterday + 3 days loaded');
  assert.strictEqual(cal.hold(new Date('2026-12-15T13:10:00Z')).name, 'Core CPI (MoM)');
  assert.strictEqual(cal.hold(new Date('2026-12-15T15:30:00Z')), null);
  assert.strictEqual(cal.publicState(new Date('2026-12-15T13:10:00Z')).hold.name, 'Core CPI (MoM)');

  const off = new MacroCalendar({ fetchImpl: fakeFetch, days: 3, enabled: false });
  await off.refresh(new Date('2026-12-15T12:00:00Z'));
  assert.strictEqual(off.hold(new Date('2026-12-15T13:30:00Z')), null, 'NEXUS_MACRO_BLACKOUT=off disables it');

  const down = new MacroCalendar({ fetchImpl: async () => { throw new Error('offline'); }, days: 2, log: () => {} });
  const ds = await down.refresh(new Date('2026-12-15T12:00:00Z'));
  assert.ok(!ds.ok && /offline/.test(ds.error), 'failure is reported in the status');
  assert.strictEqual(down.hold(new Date('2026-12-15T13:30:00Z')), null, 'fails open: no calendar → bot keeps trading');
  assert.ok(down.stale(new Date('2026-12-15T12:00:00Z')), 'failed calendar reported as stale');
  assert.ok(!cal.stale(new Date('2026-12-15T13:00:00Z')) && cal.stale(new Date('2026-12-15T16:00:01Z')), 'fresh for 3 h, then stale');
  console.log('✓ L10: calendar refresh, current hold, off switch, fails open with the error in its status');

  // where server.js applies it
  const src = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
  const guard = src.indexOf("const macroHold = ['BUY', 'SHORT', 'REPLACE'].includes(action) ? macroCalendar.hold() : null;");
  assert.ok(guard > 0, 'entry guard present');
  assert.ok(guard < src.indexOf("if (action === 'REPLACE' && confidence >= AT.confidenceThreshold && replaceSymbol)"), 'checked before REPLACE closes anything');
  assert.ok(guard < src.indexOf("if (action === 'BUY' && !hasPos"), 'checked before BUY');
  const addGuard = src.indexOf("} else if (rAction === 'ADD' && canAdd && rConf >= 0.82 && addNotional > 0 && macroCalendar.hold()) {");
  assert.ok(addGuard > 0 && addGuard < src.indexOf("} else if (rAction === 'ADD' && canAdd && rConf >= 0.82 && addNotional > 0) {"), 'ADD guarded');
  assert.ok(src.indexOf("if (rAction === 'CLOSE' && rConf >= 0.72)") < addGuard, 'CLOSE path untouched (exits never blocked)');
  assert.ok(src.includes('L10 blackout inactive until it loads again'), 'stale calendar is logged in the AT log');
  console.log('✓ L10: server.js blocks BUY / SHORT / REPLACE / ADD during a blackout; closes and stops untouched');
})().catch((e) => { console.error(e); process.exit(1); });
