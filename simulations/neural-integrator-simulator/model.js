/* Linear opponent-unit model from the CN neural-integrator lesson.
 * Time is in ms. States and inputs use compatible arbitrary units.
 * Exact mode updates avoid numerical drift near neutral feedback balance.
 */
(function (root) {
  'use strict';
  const defaults = Object.freeze({tau: 5, ws: 1, w: 1.9999, vs: 1, v: 0.9});
  const keys = Object.keys(defaults);
  function finite(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError(`${name} must be a finite number.`);
    }
    return value;
  }
  function validateParams(values = {}) {
    if (!values || typeof values !== 'object' || Array.isArray(values)) {
      throw new TypeError('Parameters must be an object.');
    }
    for (const key of Object.keys(values)) {
      if (!keys.includes(key)) throw new TypeError(`Unknown parameter: ${key}`);
    }
    const p = {...defaults, ...values};
    keys.forEach(key => finite(p[key], key));
    if (p.tau <= 0) throw new RangeError('tau must be positive.');
    if (!Number.isFinite((1 + p.ws + p.w) / p.tau) ||
        !Number.isFinite((1 + p.ws - p.w) / p.tau)) {
      throw new RangeError('The mode rates exceed the numerical range.');
    }
    return p;
  }
  function validateState(state) {
    if (!Array.isArray(state) || state.length !== 2) {
      throw new TypeError('State must contain exactly two numbers.');
    }
    state.forEach((value, index) => finite(value, `x${index + 1}`));
    return state;
  }
  function modes(values = {}) {
    const p = validateParams(values);
    const sumRate = (1 + p.ws + p.w) / p.tau;
    const differenceRate = (1 + p.ws - p.w) / p.tau;
    return {
      sumRate,
      differenceRate,
      // A negative signed time constant denotes growth, not retention.
      sumTau: sumRate === 0 ? Infinity : 1 / sumRate,
      differenceTau: differenceRate === 0 ? Infinity : 1 / differenceRate,
      regime: differenceRate > 0 ? 'leaky' : differenceRate < 0 ? 'unstable' : 'neutral'
    };
  }
  function rhs(state, values = {}, u = 0) {
    validateState(state);
    finite(u, 'Input');
    const p = validateParams(values);
    const [x1, x2] = state;
    const result = [
      (-(1 + p.ws) * x1 - p.w * x2 + (p.vs - p.v) * u) / p.tau,
      (-p.w * x1 - (1 + p.ws) * x2 - (p.vs - p.v) * u) / p.tau
    ];
    if (!result.every(Number.isFinite)) throw new RangeError('The derivative exceeds the numerical range.');
    return result;
  }
  function modeStep(value, rate, forcing, h) {
    if (h === 0 || (value === 0 && forcing === 0)) return value;
    if (rate !== 0 && forcing === rate * value) return value;
    const exponent = -rate * h;
    let integral;
    if (rate === 0 || exponent === 0) {
      integral = h;
    } else if (Math.abs(exponent) < 1e-5) {
      // expm1 prevents cancellation; this form also covers tiny rates.
      integral = h * (Math.expm1(exponent) / exponent);
    } else {
      integral = -Math.expm1(exponent) / rate;
    }
    if (exponent > 1 && forcing !== 0) {
      // In a growing mode, sum around its forced equilibrium rather than
      // subtracting two exponentially amplified terms (possibly Inf - Inf).
      const equilibrium = forcing / rate;
      if (Number.isFinite(equilibrium)) {
        return equilibrium + (value - equilibrium) * Math.exp(exponent);
      }
    }
    return value * Math.exp(exponent) + forcing * integral;
  }
  function step(state, values = {}, h = 0, u = 0) {
    validateState(state);
    finite(h, 'Time increment');
    finite(u, 'Input');
    if (h < 0) throw new RangeError('Time increment must be nonnegative.');
    const p = validateParams(values);
    if (h === 0) return [...state];
    const m = modes(p);
    const sum = state[0] + state[1];
    const difference = state[0] - state[1];
    // Opposed inputs u1=u, u2=-u cancel in the sum mode.
    const nextSum = modeStep(sum, m.sumRate, 0, h);
    const nextDifference = modeStep(difference, m.differenceRate,
      2 * (p.vs - p.v) * u / p.tau, h);
    const result = [(nextSum + nextDifference) / 2, (nextSum - nextDifference) / 2];
    if (!result.every(Number.isFinite)) throw new RangeError('The linear state exceeds the numerical range.');
    return result;
  }
  const api = {defaults, validateParams, modes, rhs, step};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.IntegratorModel = api;
})(typeof window === 'undefined' ? globalThis : window);
