'use strict';
// Virtual agents (10k simulated capital): prices, indicators, the decision → position path, kill rules
// and the death → Requiem → respawn cycle, with Alpaca and Claude mocked. Run: node test/agents.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const src = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
const block = src.slice(src.indexOf('// ─── Multi-Agent Evolution System'), src.indexOf('// ─── Agent API Endpoints'));
const schema = src.match(/db\.exec\(`([\s\S]*?)`\)/)[1];
const helpers = ['function dailyBarsParams', 'function computeRSI'].map((h) => {
  const i = src.indexOf(h); let depth = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') depth++; else if (src[j] === '}' && --depth === 0) break; }
  return src.slice(i, j + 1);
}).join('\n');

function harness({ snapshotStatus = 200, aiReply }) {
  const db = new Database(':memory:'); db.exec(schema);
  const calls = [];
  const closes = Array.from({ length: 60 }, (_, i) => 100 + i * 0.5);           // steady uptrend
  const alpacaDataFetch = async (p) => {
    calls.push(p);
    if (p.startsWith('/v2/stocks/snapshots')) {
      const syms = decodeURIComponent(p.match(/symbols=([^&]+)/)[1]).split(',');
      const body = Object.fromEntries(syms.map((s) => [s, { latestTrade: { p: 130 }, prevDailyBar: { c: 128 } }]));
      return { ok: snapshotStatus === 200, status: snapshotStatus, json: async () => body };
    }
    if (p.startsWith('/v2/stocks/bars')) {
      const syms = new URLSearchParams(p.split('?')[1]).get('symbols').split(',');
      return { ok: true, status: 200, json: async () => ({ bars: Object.fromEntries(syms.map((s) => [s, closes.map((c) => ({ c }))])), next_page_token: null }) };
    }
    throw new Error('unexpected ' + p);
  };
  const fetch = async () => ({ json: async () => ({ content: [{ text: aiReply }] }) });
  const AT = { watchlist: [] };
  const timers = [];
  const fakeSetTimeout = (fn, ms) => { timers.push({ fn, ms }); return 0; };
  const api = new Function('db', 'alpacaDataFetch', 'fetch', 'AT', 'STOCK_UNIVERSE', 'broadcast', 'sendTelegram', 'isMarketHours', 'console', 'setTimeout',
    `${helpers}\n${block}\nreturn { spawnAgent, agentCycle, agentTimers, agentUpdatePrices, agentFetchTechIndicators, agentDeathReason, killAgent };`)(
    db, alpacaDataFetch, fetch, AT, ['SPY'], () => {}, async () => {}, () => true, { log() {}, warn() {}, error() {} }, fakeSetTimeout);
  return { db, api, calls, timers };
}

(async () => {
  {
    const { api, calls } = harness({ aiReply: '{}' });
    const px = await api.agentUpdatePrices('hawk_1', ['NVDA', 'AMD', 'META']);
    assert.deepStrictEqual(Object.keys(px).sort(), ['AMD', 'META', 'NVDA']);
    assert.ok(calls[0].includes('/v2/stocks/snapshots') && calls[0].includes('feed=iex'), 'snapshots on the IEX feed');
    const ind = await api.agentFetchTechIndicators(['NVDA', 'AMD']);
    assert.ok(ind.NVDA.rsi != null && ind.NVDA.vsSma20 > 0 && ind.NVDA.chg20d > 0, 'RSI, SMA20 distance and 20-day change computed');
    assert.ok(/start=\d{4}-\d{2}-\d{2}/.test(calls[1]), 'daily bars requested from a start date');
    console.log('✓ agents: every symbol priced (IEX snapshots) and daily indicators computed');
  }
  {
    const { db, api } = harness({ aiReply: 'Ok: {"symbol":"nvda","side":"long","confidence":0.8,"reasoning":"trend {forte}"}' });
    const id = api.spawnAgent('hawk');
    clearInterval(api.agentTimers.get(id));
    await api.agentCycle(id, 'k');
    const pos = db.prepare('SELECT * FROM agent_positions WHERE agent_id=?').all(id);
    assert.strictEqual(pos.length, 1, 'one virtual position opened');
    assert.strictEqual(pos[0].symbol, 'NVDA');
    assert.strictEqual(pos[0].qty, Math.floor(10000 * 0.15 / 130));
    assert.strictEqual(db.prepare('SELECT executed FROM decisions WHERE agent_id=?').get(id).executed, 1);
    console.log('✓ agents: a confident decision opens a virtual position (lower-case symbol and braces in the reasoning handled)');
  }
  {
    const { db, api } = harness({ aiReply: '{"symbol":"NVDA","side":"long","confidence":0.5,"reasoning":"debole"}' });
    const id = api.spawnAgent('hawk'); clearInterval(api.agentTimers.get(id));
    await api.agentCycle(id, 'k');
    const dec = db.prepare('SELECT * FROM decisions WHERE agent_id=?').get(id);
    assert.strictEqual(dec.executed, 0);
    assert.ok(/non eseguito: confidenza 0.5 < soglia 0.65/.test(dec.reasoning));
    assert.strictEqual(db.prepare('SELECT COUNT(*) n FROM agent_positions').get().n, 0);
    console.log('✓ agents: a skipped decision is logged as not executed, with the reason');
  }
  {
    const { db, api } = harness({ snapshotStatus: 403, aiReply: '{"symbol":"NVDA","side":"long","confidence":0.9}' });
    const id = api.spawnAgent('owl'); clearInterval(api.agentTimers.get(id));
    await api.agentCycle(id, 'k');
    assert.strictEqual(db.prepare('SELECT action FROM decisions WHERE agent_id=?').get(id).action, 'SKIP');
    assert.strictEqual(db.prepare('SELECT COUNT(*) n FROM agent_positions').get().n, 0);
    console.log('✓ agents: without prices the cycle stops and says so (SKIP)');
  }
  {
    const { api } = harness({ aiReply: '{}' });
    const r = (o) => api.agentDeathReason({ capitalStart: 10000, capital: 10000, peak: 10000, killDrawdown: 0.3, closedPnls: [], ...o });
    assert.strictEqual(r({}), null);
    assert.ok(/Drawdown/.test(r({ capital: 6900 })), 'drawdown rule kept');
    assert.strictEqual(r({ closedPnls: [-1, -1, -1, -1, -1] }), null, 'not judged before 8 trades');
    assert.ok(/5 trade in perdita consecutivi/.test(r({ closedPnls: [-1, -1, -1, -1, -1, 2, 3, 4] })), 'losing streak');
    assert.strictEqual(r({ closedPnls: [-1, -1, -1, -1, 5, -1, -1, -1] }), null, 'streak broken by a win');
    assert.ok(/Capitale -9.0%/.test(r({ capital: 9100, closedPnls: [1, -1, 1, -1, 1, -1, 1, -1] })), 'below start after enough trades');
    console.log('✓ agents: kill rules reachable (drawdown, 5 losses in a row, -8% after 8 trades)');
  }
  {
    const { db, api, timers } = harness({ aiReply: '{}' });
    const id = api.spawnAgent('owl'); clearInterval(api.agentTimers.get(id));
    await api.killAgent(id, '5 trade in perdita consecutivi', 'k');
    assert.strictEqual(db.prepare('SELECT COUNT(*) n FROM requiem').get().n, 1, 'requiem written');
    const respawns = () => timers.filter((t) => t.ms >= 60000);
    assert.strictEqual(respawns().length, 1, 'replacement scheduled');
    respawns()[0].fn();
    const alive = db.prepare("SELECT id FROM agents WHERE status='alive'").all();
    assert.strictEqual(alive.length, 1); assert.ok(alive[0].id.startsWith('owl_') && alive[0].id !== id, 'a new owl replaces the dead one');
    clearInterval(api.agentTimers.get(alive[0].id));
    await api.killAgent(alive[0].id, 'Terminato manualmente', 'k');
    assert.strictEqual(respawns().length, 1, 'no replacement after a manual kill');
    console.log('✓ agents: death → Requiem written → a new agent of the same personality takes over (not after a manual kill)');
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
