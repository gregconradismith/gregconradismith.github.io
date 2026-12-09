/* Deterministic simulation state, independent of plotting and animation speed. */
(function (root) {
  'use strict';
  const Model = typeof module !== 'undefined' && module.exports
    ? require('./model.js') : root.IntegratorModel;
  const STATE_LIMIT = 1e6;
  const MAX_ADVANCE_MS = 3600000;
  const MAX_HISTORY = 120000;
  const finite = (value, name) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError(`${name} must be a finite number.`);
    }
    return value;
  };
  const validState = state => {
    if (!Array.isArray(state) || state.length !== 2 || !state.every(Number.isFinite)) {
      throw new TypeError('State must contain exactly two finite numbers.');
    }
    if (Math.max(...state.map(Math.abs)) > STATE_LIMIT) {
      throw new RangeError(`States must be within ±${STATE_LIMIT}.`);
    }
    return [...state];
  };
  class IntegratorSession {
    constructor(options = {}) {
      this.params = Model.validateParams(options.params || {});
      this.t = 0;
      this.state = validState(options.state || [0, 0]);
      this.running = false;
      this.pendingPulse = null;
      this.stoppedReason = null;
      this.history = [];
      this.historyCompacted = false;
      this._lastEventTime = 0;
      this._record('start');
    }
    get input() { return this.pendingPulse ? this.pendingPulse.amplitude : 0; }
    get pulseRemainingMs() { return this.pendingPulse ? Math.max(0, this.pendingPulse.endTime - this.t) : 0; }
    get safetyStopped() { return this.stoppedReason !== null; }
    _record(event = '') {
      const [x1, x2] = this.state;
      this.history.push({t: this.t, x1, x2, sum: x1 + x2, difference: x1 - x2,
        u: this.input, ...this.params, event});
      if (this.history.length > MAX_HISTORY) {
        // Retain all recent samples and preferentially keep older event rows.
        const halfway = Math.floor(this.history.length / 2);
        this.history = this.history.slice(0, halfway).filter((row, index) => row.event || index % 2 === 0)
          .concat(this.history.slice(halfway));
        if (this.history.length > MAX_HISTORY) this.history = this.history.slice(-MAX_HISTORY);
        this.historyCompacted = true;
      }
    }
    setParameters(patch) {
      const next = Model.validateParams({...this.params, ...patch});
      if (Object.keys(next).every(key => next[key] === this.params[key])) return this;
      this._record('before parameter change');
      this.params = next;
      this._lastEventTime = this.t;
      this._record('parameter change');
      return this;
    }
    pulse(amplitude, durationMs) {
      finite(amplitude, 'Pulse amplitude');
      finite(durationMs, 'Pulse duration');
      if (durationMs <= 0 || durationMs > MAX_ADVANCE_MS || !Number.isFinite(this.t + durationMs) || this.t + durationMs === this.t) {
        throw new RangeError('Pulse duration must be positive and at most 3,600,000 ms.');
      }
      if (this.safetyStopped) return this;
      this._record(this.pendingPulse ? 'before pulse replacement' : 'before pulse');
      this.pendingPulse = {amplitude, endTime: this.t + durationMs};
      this._lastEventTime = this.t;
      this._record('pulse start');
      return this;
    }
    cancelPulse() {
      if (!this.pendingPulse) return this;
      this._record('before pulse cancellation');
      this.pendingPulse = null;
      this._lastEventTime = this.t;
      this._record('pulse cancelled');
      return this;
    }
    perturb(kind, amount) {
      finite(amount, 'Perturbation');
      if (!['along', 'across'].includes(kind)) throw new TypeError('Perturbation kind must be along or across.');
      if (this.safetyStopped) return this;
      const change = kind === 'along' ? [amount, -amount] : [amount, amount];
      const next = validState(this.state.map((value, index) => value + change[index]));
      this._record('before perturbation');
      this.state = next;
      this._lastEventTime = this.t;
      this._record(`${kind} perturbation`);
      return this;
    }
    restart() {
      this.t = 0;
      this.state = [0, 0];
      this.pendingPulse = null;
      this.running = false;
      this.stoppedReason = null;
      this._lastEventTime = 0;
      this.history = [];
      this.historyCompacted = false;
      this._record('restart');
      return this;
    }
    _sampleStep() {
      const age = this.t - this._lastEventTime;
      const rates = Model.modes(this.params);
      const finiteTaus = [rates.sumTau, rates.differenceTau].map(Math.abs).filter(Number.isFinite);
      const fastTau = finiteTaus.length ? Math.min(...finiteTaus) : 5;
      const fineWindow = Math.min(25, 10 * fastTau);
      if (age < fineWindow) return Math.max(0.001, Math.min(0.25, fastTau / 10));
      if (age < 250) return 2;
      if (age < 2500) return 20;
      if (age < 25000) return 100;
      return 250;
    }
    _safeStep(h) {
      const within = candidate => candidate.every(Number.isFinite) && Math.max(...candidate.map(Math.abs)) <= STATE_LIMIT;
      let candidate;
      try { candidate = Model.step(this.state, this.params, h, this.input); } catch (error) {
        if (!(error instanceof RangeError)) throw error;
      }
      if (candidate && within(candidate)) {
        this.state = candidate;
        return h;
      }
      // Locate a finite boundary state, rather than clipping an unstable solution.
      let low = 0, high = h, safe = [...this.state];
      for (let i = 0; i < 60; i++) {
        const middle = (low + high) / 2;
        try {
          const next = Model.step(this.state, this.params, middle, this.input);
          if (within(next)) { low = middle; safe = next; } else high = middle;
        } catch (error) {
          if (!(error instanceof RangeError)) throw error;
          high = middle;
        }
      }
      this.state = safe;
      this.stoppedReason = 'The unbounded linear model reached the safety limit (|x| = 1,000,000). Restart to continue.';
      this.running = false;
      return low;
    }
    advance(durationMs) {
      finite(durationMs, 'Advance duration');
      if (durationMs < 0 || durationMs > MAX_ADVANCE_MS || !Number.isFinite(this.t + durationMs)) {
        throw new RangeError('Advance duration must be between 0 and 3,600,000 ms.');
      }
      if (durationMs === 0 || this.safetyStopped) return this;
      const target = this.t + durationMs;
      if (target === this.t) throw new RangeError('Advance duration is below time resolution.');
      while (this.t < target && !this.safetyStopped) {
        const boundary = this.pendingPulse ? Math.min(target, this.pendingPulse.endTime) : target;
        const remaining = boundary - this.t;
        const h = Math.min(this._sampleStep(), remaining);
        const advanced = this._safeStep(h);
        if (advanced === h) this.t = h === remaining ? boundary : this.t + h;
        else this.t += advanced;
        this._record(this.safetyStopped ? 'safety stop' : '');
        if (this.safetyStopped) break;
        if (this.pendingPulse && this.t === this.pendingPulse.endTime) {
          this._record('before pulse end');
          this.pendingPulse = null;
          this._lastEventTime = this.t;
          this._record('pulse end');
        }
      }
      return this;
    }
    toCSV({windowMs} = {}) {
      if (windowMs !== undefined && (!Number.isFinite(windowMs) || windowMs <= 0)) {
        throw new RangeError('CSV window must be positive and finite.');
      }
      const start = windowMs === undefined ? -Infinity : this.t - windowMs;
      const columns = ['t', 'x1', 'x2', 'sum', 'difference', 'u', 'tau', 'ws', 'w', 'vs', 'v', 'event'];
      const heading = ['time_ms', 'x1', 'x2', 'sum', 'difference', 'opposed_input_u', 'tau_ms', 'ws', 'w', 'vs', 'v', 'event'];
      const csv = value => typeof value === 'number' ? String(value) : '"' + String(value).replaceAll('"', '""') + '"';
      return [heading.join(','), ...this.history.filter(row => row.t >= start).map(row => columns.map(key => csv(row[key])).join(','))].join('\n') + '\n';
    }
  }
  IntegratorSession.STATE_LIMIT = STATE_LIMIT;
  IntegratorSession.MAX_ADVANCE_MS = MAX_ADVANCE_MS;
  if (typeof module !== 'undefined' && module.exports) module.exports = IntegratorSession;
  root.IntegratorSession = IntegratorSession;
})(typeof window === 'undefined' ? globalThis : window);
