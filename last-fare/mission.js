/* Pure mission rules. Loaded by index.html as a classic script and by Node via require(). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Mission = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var BATTERY_IDS = ['battery-1', 'battery-2', 'battery-3'];
  var PASSENGER = { HIDDEN: 'hidden', WAITING: 'waiting', ABOARD: 'aboard', DELIVERED: 'delivered' };
  var HINT_PICKUP = 'Pick up your passenger';
  var RECEIPT_TEXT = '1 passenger delivered';

  function create() {
    return { collected: [], passenger: PASSENGER.HIDDEN, hint: '' };
  }

  function next(m, changes) {
    return { collected: changes.collected || m.collected, passenger: changes.passenger || m.passenger,
      hint: changes.hint !== undefined ? changes.hint : m.hint };
  }

  function lampCount(m) { return m.collected.length; }
  function isPowered(m) { return m.collected.length >= BATTERY_IDS.length; }
  function isDelivered(m) { return m.passenger === PASSENGER.DELIVERED; }
  function showWin(m) { return isDelivered(m); }
  function receipt(m) { return isDelivered(m) ? RECEIPT_TEXT : null; }
  function isDrivingFrozen(m) { return isDelivered(m); }

  /** Battery contact. Unknown IDs, repeats and contact after delivery change nothing. */
  function collectBattery(m, id) {
    if (isDelivered(m) || BATTERY_IDS.indexOf(id) < 0 || m.collected.indexOf(id) >= 0) return m;
    var collected = m.collected.concat(id);
    var changes = { collected: collected };
    if (collected.length === BATTERY_IDS.length && m.passenger === PASSENGER.HIDDEN) {
      changes.passenger = PASSENGER.WAITING;
    }
    return next(m, changes);
  }

  /** E press. opts: { inZone, stopped } (both must be true). */
  function attemptPickup(m, opts) {
    if (m.passenger !== PASSENGER.WAITING || !opts || opts.inZone !== true || opts.stopped !== true) return m;
    return next(m, { passenger: PASSENGER.ABOARD });
  }

  /** Cab enters the portal. Unpowered: nothing. Powered and empty: hint. Powered with passenger: delivery. */
  function enterPortal(m) {
    if (!isPowered(m)) return m;
    if (m.passenger === PASSENGER.ABOARD) return next(m, { passenger: PASSENGER.DELIVERED, hint: '' });
    if (m.passenger === PASSENGER.WAITING) return next(m, { hint: HINT_PICKUP });
    return m;
  }

  function leavePortal(m) {
    return m.hint ? next(m, { hint: '' }) : m;
  }

  function objective(m) {
    if (isDelivered(m)) return 'Fare complete. Press R to play again.';
    if (m.passenger === PASSENGER.ABOARD) return 'Drive your passenger into the portal.';
    if (m.passenger === PASSENGER.WAITING) return 'Collect your passenger at the cab stop (stop, then press E).';
    return 'Collect all 3 batteries (' + m.collected.length + '/3) to power the portal.';
  }

  return {
    BATTERY_IDS: BATTERY_IDS, PASSENGER: PASSENGER, HINT_PICKUP: HINT_PICKUP, RECEIPT_TEXT: RECEIPT_TEXT,
    create: create, reset: create, collectBattery: collectBattery, attemptPickup: attemptPickup,
    enterPortal: enterPortal, leavePortal: leavePortal, lampCount: lampCount, isPowered: isPowered,
    isDelivered: isDelivered, showWin: showWin, receipt: receipt, isDrivingFrozen: isDrivingFrozen,
    objective: objective
  };
});
