'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('./mission.js');

const [B1, B2, B3] = M.BATTERY_IDS;
const powered = () => [B1, B2, B3].reduce(M.collectBattery, M.create());
const waiting = powered;
const aboard = () => M.attemptPickup(powered(), { inZone: true, stopped: true });
const delivered = () => M.enterPortal(aboard());
const initial = M.create();

test('initial state: no lamps, no passenger, no hint, no receipt', () => {
  const m = M.create();
  assert.equal(M.lampCount(m), 0);
  assert.equal(M.isPowered(m), false);
  assert.equal(m.passenger, 'hidden');
  assert.equal(m.hint, '');
  assert.equal(M.showWin(m), false);
  assert.equal(M.receipt(m), null);
});

test('each unique battery lights exactly one lamp', () => {
  let m = M.create();
  m = M.collectBattery(m, B1); assert.equal(M.lampCount(m), 1);
  m = M.collectBattery(m, B2); assert.equal(M.lampCount(m), 2);
  assert.equal(M.isPowered(m), false);
});

test('duplicate and unknown battery IDs leave the count unchanged', () => {
  let m = M.collectBattery(M.create(), B1);
  assert.equal(M.collectBattery(m, B1), m);
  assert.equal(M.lampCount(M.collectBattery(m, 'nope')), 1);
  const p = powered();
  assert.equal(M.lampCount(M.collectBattery(p, B3)), 3);
  assert.equal(M.collectBattery(p, B3).passenger, 'waiting');
});

test('third pickup powers portal and reveals the passenger as waiting', () => {
  const m = powered();
  assert.equal(M.isPowered(m), true);
  assert.equal(m.passenger, 'waiting');
});

test('first two batteries do not reveal the passenger', () => {
  const m = M.collectBattery(M.collectBattery(M.create(), B1), B2);
  assert.equal(m.passenger, 'hidden');
});

test('portal visits with 0, 1 or 2 batteries leave the mission active', () => {
  let m = M.create();
  for (const id of [null, B1, B2]) {
    if (id) m = M.collectBattery(m, id);
    const after = M.enterPortal(m);
    assert.equal(after.passenger, 'hidden');
    assert.equal(after.hint, '');
    assert.equal(M.showWin(after), false);
    assert.equal(M.receipt(after), null);
  }
});

test('empty powered portal visit shows the hint; leaving clears it', () => {
  const m = M.enterPortal(waiting());
  assert.equal(m.hint, 'Pick up your passenger');
  assert.equal(m.passenger, 'waiting');
  assert.equal(M.showWin(m), false);
  assert.equal(M.receipt(m), null);
  assert.equal(M.leavePortal(m).hint, '');
});

test('invalid pickup attempts have no effect', () => {
  const w = waiting();
  assert.equal(M.attemptPickup(w, { inZone: false, stopped: true }), w);
  assert.equal(M.attemptPickup(w, { inZone: true, stopped: false }), w);
  assert.equal(M.attemptPickup(w, { inZone: false, stopped: false }), w);
  assert.equal(M.attemptPickup(w, undefined), w);
  const h = M.create();
  assert.equal(M.attemptPickup(h, { inZone: true, stopped: true }), h);
  const partial = M.collectBattery(M.create(), B1);
  assert.equal(M.attemptPickup(partial, { inZone: true, stopped: true }), partial);
});

test('valid pickup boards exactly once; repeats do nothing', () => {
  const a = aboard();
  assert.equal(a.passenger, 'aboard');
  assert.equal(M.attemptPickup(a, { inZone: true, stopped: true }), a);
  const d = delivered();
  assert.equal(M.attemptPickup(d, { inZone: true, stopped: true }), d);
});

test('delivery requires a passenger aboard', () => {
  assert.equal(M.isDelivered(M.enterPortal(waiting())), false);
  assert.equal(M.isDelivered(M.enterPortal(M.create())), false);
});

test('delivery with passenger ends mission with one receipt', () => {
  const d = delivered();
  assert.equal(d.passenger, 'delivered');
  assert.equal(M.showWin(d), true);
  assert.equal(M.receipt(d), '1 passenger delivered');
  assert.equal(M.isDrivingFrozen(d), true);
  assert.equal(d.hint, '');
  // repeated portal entry or battery contact cannot add a second receipt or change state
  assert.equal(M.enterPortal(d), d);
  assert.equal(M.collectBattery(d, B1), d);
  assert.equal(M.receipt(M.enterPortal(d)), '1 passenger delivered');
});

test('receipt is absent before delivery in every earlier phase', () => {
  for (const m of [M.create(), powered(), M.enterPortal(waiting()), aboard()]) {
    assert.equal(M.receipt(m), null);
    assert.equal(M.showWin(m), false);
    assert.equal(M.isDrivingFrozen(m), false);
  }
});

test('restart restores the initial state from every phase', () => {
  const phases = [
    M.create(),
    M.collectBattery(M.create(), B1),
    M.collectBattery(M.collectBattery(M.create(), B1), B2),
    waiting(),
    M.enterPortal(waiting()),
    aboard(),
    delivered()
  ];
  for (const m of phases) assert.deepEqual(M.reset(m), initial);
});

test('receipt is gone immediately after restart', () => {
  const r = M.reset(delivered());
  assert.equal(M.receipt(r), null);
  assert.equal(M.showWin(r), false);
  assert.equal(M.isDrivingFrozen(r), false);
  assert.equal(M.lampCount(r), 0);
  assert.equal(r.passenger, 'hidden');
});

test('a run after restart delivers exactly one new receipt', () => {
  let m = M.reset(delivered());
  m = M.attemptPickup(m, { inZone: true, stopped: true });
  assert.equal(m.passenger, 'hidden');
  m = [B1, B2, B3].reduce(M.collectBattery, m);
  m = M.attemptPickup(m, { inZone: true, stopped: true });
  m = M.enterPortal(m);
  assert.equal(M.receipt(m), '1 passenger delivered');
});

test('objective text follows the mission phase', () => {
  assert.match(M.objective(M.create()), /0\/3/);
  assert.match(M.objective(waiting()), /cab stop/i);
  assert.match(M.objective(aboard()), /portal/i);
  assert.match(M.objective(delivered()), /complete/i);
});
