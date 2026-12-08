'use strict';
const assert = require('node:assert/strict');
const M = require('./model.js');
const Session = require('./session.js');
let checks = 0;
function close(actual, expected, relative = 1e-10, absolute = 1e-12) {
  assert.ok(Math.abs(actual - expected) <= absolute + relative * Math.abs(expected), `${actual} != ${expected}`);
  checks++;
}
function pairClose(actual, expected, relative, absolute) { actual.forEach((value, index) => close(value, expected[index], relative, absolute)); }
function throws(action) { assert.throws(action); checks++; }

// Compare against independent modal solutions and the original matrix RHS.
const p = {...M.defaults};
const modes = M.modes(p);
close(modes.differenceTau, 50000);
close(modes.sumTau, 5 / 3.9999);
assert.equal(modes.regime, 'leaky'); checks++;
pairClose(M.rhs([0.3, -0.1], p, 0.7), [(-2 * 0.3 + 1.9999 * 0.1 + 0.1 * 0.7) / 5,
  (-1.9999 * 0.3 + 2 * 0.1 - 0.1 * 0.7) / 5]);
const independent = ([a, b], q, t, input) => {
  const sum = (a + b) * Math.exp(-(1 + q.ws + q.w) * t / q.tau);
  const rate = (1 + q.ws - q.w) / q.tau;
  const difference = rate === 0 ? a - b + 2 * (q.vs - q.v) * input * t / q.tau
    : (a - b) * Math.exp(-rate * t) + 2 * (q.vs - q.v) * input / q.tau * (1 - Math.exp(-rate * t)) / rate;
  return [(sum + difference) / 2, (sum - difference) / 2];
};
for (const w of [1.9, 1.99, 1.9999, 2, 2.0001, 2.1]) {
  const q = {...p, w};
  pairClose(M.step([0.2, -0.1], q, 20, 1), independent([0.2, -0.1], q, 20, 1), 1e-9);
  const one = M.step([0.2, -0.1], q, 20, 1);
  let many = [0.2, -0.1];
  for (let i = 0; i < 400; i++) many = M.step(many, q, 0.05, 1);
  pairClose(one, many, 1e-10);
}

// Exact neutrality must not be mistaken for slow leak, even near the boundary.
assert.equal(M.modes({...p, w: 2}).regime, 'neutral'); checks++;
assert.equal(M.modes({...p, w: 2}).differenceTau, Infinity); checks++;
assert.equal(M.modes({...p, w: 2 + 1e-12}).regime, 'unstable'); checks++;
assert.equal(M.modes({...p, w: 2 - 1e-12}).regime, 'leaky'); checks++;
pairClose(M.step([1, -1], {...p, w: 2}, 100000), [1, -1]);
pairClose(M.step([1, -1], p, 50000), [Math.exp(-1), -Math.exp(-1)]);
pairClose(M.step([1, 1], p, modes.sumTau), [Math.exp(-1), Math.exp(-1)]);
pairClose(M.step([0.2, -0.2], {...p, w: 2.0001}, 50000), [0.2 * Math.E, -0.2 * Math.E]);
// expm1 covers the small-exponent forcing limit without cancellation.
pairClose(M.step([0, 0], {...p, w: 2 - 1e-12}, 1e-6, 1), [2e-8, -2e-8], 1e-9, 1e-20);
// Zero remains zero even for a formally enormous unstable exponential.
pairClose(M.step([0, 0], {...p, w: 2.1}, 1e8, 0), [0, 0]);
// An exactly initialized forced equilibrium remains a solution even when unstable.
const balancedGrowth = {...p, w: 2.125, v: 0.875};
pairClose(M.step([-1, 1], balancedGrowth, 1e8, 1), [-1, 1]);

// Independent RK4 of the original coupled equations (no modal transformation).
function rk4(state, q, h, u) {
  const f = ([a, b]) => [(-(1 + q.ws) * a - q.w * b + q.vs * u + q.v * -u) / q.tau,
    (-q.w * a - (1 + q.ws) * b + q.v * u + q.vs * -u) / q.tau];
  const add = (a, b, scale) => a.map((value, index) => value + scale * b[index]);
  const a = f(state), b = f(add(state, a, h / 2)), c = f(add(state, b, h / 2)), d = f(add(state, c, h));
  return state.map((value, index) => value + h * (a[index] + 2 * b[index] + 2 * c[index] + d[index]) / 6);
}
for (const tau of [1, 5, 100]) {
  for (const w of [1.9, 2, 2.1]) {
    const q = {...p, tau, w};
    let integrated = [0.3, -0.2];
    for (let i = 0; i < 4000; i++) integrated = rk4(integrated, q, 0.0025, 0.7);
    pairClose(M.step([0.3, -0.2], q, 10, 0.7), integrated, 1e-9);
  }
}

// Boundary values actually exposed in the browser controls.
for (const tau of [1, 100]) for (const w of [1.9, 2.1]) {
  for (const amplitude of [-5, -0.1, 0.1, 5]) for (const duration of [1, 1000]) {
    const boundary = new Session({params: {tau, w}});
    boundary.pulse(amplitude, duration).advance(duration);
    assert.ok(boundary.state.every(Number.isFinite)); checks++;
    assert.ok(boundary.t <= duration); checks++;
    if (!boundary.safetyStopped) close(boundary.t, duration);
  }
}

const neutral = new Session({params: {w: 2}});
neutral.pulse(1, 20).advance(20);
pairClose(neutral.state, [0.4, -0.4]);
assert.equal(neutral.input, 0); assert.equal(neutral.pendingPulse, null); checks += 2;
neutral.advance(100000);
pairClose(neutral.state, [0.4, -0.4]);
neutral.pulse(-1, 20).advance(20);
pairClose(neutral.state, [0, 0], 1e-10, 1e-12);

const near = new Session();
near.pulse(1, 20).advance(20);
close(near.state[0], -Math.expm1(-20 / modes.differenceTau) * modes.differenceTau * 0.02);
const peak = near.state[0];
near.advance(100000);
close(near.state[0] / peak, Math.exp(-2));
assert.ok(near.history.length < 5000, `Too many samples: ${near.history.length}`); checks++;
const matched = new Session();
matched.pulse(1, 20);
for (let i = 0; i < 100; i++) matched.advance(0.2);
matched.advance(100000);
pairClose(matched.state, near.state, 1e-10);

// A pulse crossing a frame/manual-advance boundary ends exactly, with left/right drive records.
const crossing = new Session({params: {w: 2}});
crossing.advance(13.25).pulse(2, 7.125).advance(100);
close(crossing.t, 113.25);
pairClose(crossing.state, [0.285, -0.285]);
const left = crossing.history.find(row => row.event === 'before pulse end');
const right = crossing.history.find(row => row.event === 'pulse end');
close(left.t, 20.375); close(right.t, 20.375);
assert.equal(left.u, 2); assert.equal(right.u, 0); checks += 2;
pairClose([left.x1, left.x2], [right.x1, right.x2]);

// Parameter changes, cancellation and perturbations preserve time and appropriate history.
const changes = new Session();
changes.pulse(1, 20).advance(5);
const oldState = [...changes.state], oldTime = changes.t;
changes.setParameters({w: 2, tau: 10});
pairClose(changes.state, oldState); close(changes.t, oldTime);
assert.equal(changes.input, 1); checks++;
const changedRows = changes.history.slice(-2);
assert.equal(changedRows[0].w, p.w); assert.equal(changedRows[1].w, 2); checks += 2;
assert.equal(changedRows[0].tau, 5); assert.equal(changedRows[1].tau, 10); checks += 2;
changes.cancelPulse();
pairClose(changes.state, oldState); close(changes.t, oldTime);
assert.equal(changes.input, 0); checks++;
changes.perturb('along', 0.25);
pairClose(changes.state, [oldState[0] + 0.25, oldState[1] - 0.25]);
const beforeAcross = [...changes.state];
changes.perturb('across', 0.5);
pairClose(changes.state, beforeAcross.map(value => value + 0.5));
close(changes.t, oldTime);
const changedCSV = changes.toCSV();
assert.match(changedCSV, /time_ms,x1,x2,sum,difference,opposed_input_u,tau_ms,ws,w,vs,v,event/); checks++;
assert.match(changedCSV, /before parameter change/); checks++;
assert.match(changedCSV, /pulse cancelled/); checks++;
assert.match(changedCSV, /1\.9999/); checks++;
assert.match(changedCSV, /along perturbation/); checks++;
changes.running = true;
changes.restart();
pairClose(changes.state, [0, 0]); close(changes.t, 0);
assert.equal(changes.running, false); assert.equal(changes.params.w, 2); assert.equal(changes.params.tau, 10); checks += 3;
assert.equal(changes.pendingPulse, null); assert.equal(changes.history.length, 1); checks += 2;

// Safety halts rather than clipping, overflowing, or silently saturating the model.
const runaway = new Session({params: {w: 2.1}, state: [0.1, -0.1]});
runaway.running = true;
runaway.advance(100000);
assert.ok(runaway.safetyStopped); assert.equal(runaway.running, false); checks += 2;
assert.ok(runaway.state.every(Number.isFinite)); checks++;
assert.ok(Math.max(...runaway.state.map(Math.abs)) <= Session.STATE_LIMIT); checks++;
close(runaway.t, Math.log(1e7) / 0.02, 1e-10);
const stoppedTime = runaway.t;
runaway.advance(10); close(runaway.t, stoppedTime);
runaway.restart(); assert.equal(runaway.stoppedReason, null); checks++;

// Controls reject invalid numbers without mutating a valid session.
for (const tau of [0, -1, Infinity, NaN]) throws(() => M.validateParams({tau}));
throws(() => M.validateParams({misspelled: 1}));
throws(() => M.step([0], p, 1));
throws(() => M.step([0, 0], p, -1));
throws(() => M.step([0, 0], p, 1, NaN));
throws(() => near.pulse(1, 0));
throws(() => near.advance(-1));
throws(() => near.advance(Session.MAX_ADVANCE_MS + 1));
throws(() => near.perturb('unknown', 1));
throws(() => near.toCSV({windowMs: 0}));
const stateBeforeInvalid = [...near.state], timeBeforeInvalid = near.t;
throws(() => near.setParameters({tau: 0}));
pairClose(near.state, stateBeforeInvalid); close(near.t, timeBeforeInvalid);

console.log(JSON.stringify({result: 'passed', checks, nearIdealRetentionMs: modes.differenceTau,
  fastSumModeMs: modes.sumTau, samplesFor100Seconds: near.history.length,
  unstableSafetyStopMs: stoppedTime}, null, 2));
