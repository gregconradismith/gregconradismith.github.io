# Neural integrator: feedback & memory

Standalone browser teaching app for APSC 450 Computational Neuroscience. Open `index.html`, or serve this folder with:

```sh
python3 -m http.server 8877 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8877/>. No external runtime libraries, fonts, build step, or network assets are required. [Public simulator](https://gregconradismith.github.io/simulations/neural-integrator-simulator/) · [CN lesson](https://gregconradismith.github.io/apsc450-computational-neuroscience-blog/oculomotor-system/).

## Start here

The app starts paused with the lesson parameters. Choose **+ Pulse**, then **Advance 100 ms**: the default 20-ms pulse leaves approximately x₁=+0.4 and x₂=−0.4. **Advance 10 s** opens a 100-s view; repeat it to expose the 50-s decay. Restart, choose a different feedback preset, and repeat the same input to compare leak, neutral persistence, and growth.

Feedback and intrinsic-time-constant changes preserve the current state and record the parameter event in history. Presets change feedback w only; they preserve τ. **Restart trajectory** zeroes the states and time while keeping the parameters. Applying a new pulse replaces any remaining pulse at that time. **Input off** cancels it without resetting the state.

Perturbations along the difference direction add (+a,−a); across it they add (+a,+a). The latter excites the fast sum mode. All three histories share the selected time window. Direction arrows use instantaneous parameters/input, while historical curves may include earlier settings. Colors and line styles distinguish plotted variables.

Playback is independent of the exact model evolution: 1× means one model millisecond per wall-clock millisecond. Speeds range from 0.001× to 100×. Backgrounding a running tab pauses it. A delayed animation frame advances at most 250 wall-clock milliseconds, avoiding a large jump after device suspension. Manual advances are 100 ms or 10 s.

## Model and numerical method

The model is the lesson's two-unit linear opponent system, with opposed u₁=u, u₂=−u:

τ x₁′=−(1+wₛ)x₁−w x₂+(vₛ−v)u,

τ x₂′=−w x₁−(1+wₛ)x₂−(vₛ−v)u.

Default τ=5 ms, wₛ=1, w=1.9999, vₛ=1, v=0.9. Time and τ are in milliseconds; states/inputs use compatible arbitrary units and gains are dimensionless. Signed coordinates are deviations, not negative firing rates or calibrated eye positions. These are illustrative parameters, not biological fits. No stochastic noise or saturation is included.

For s=x₁+x₂ and d=x₁−x₂:

τ s′=−(1+wₛ+w)s,

τ d′=−(1+wₛ−w)d+2(vₛ−v)u.

Exact exponential updates for constant drive, resolved at every input/parameter event, avoid numerical drift at neutral balance. `expm1` handles near-zero mode rates without subtractive cancellation. With the default parameters, the sum time constant is approximately 1.25 ms and the difference retention time is 50 s. At w=2 the difference is neutral; above 2 it grows. Simulation stops before the signed states exceed ±10⁶; this is a numerical display bound, not biological saturation. Restart recovers from that stop.

Adaptive history sampling preserves input endpoints, parameter events, and perturbations while allowing long experiments. Displaying a long interval compresses plotted samples by pixel extrema so a brief pulse is not discarded. Histories can eventually be compacted by the session's bounded storage policy; exact dynamics are independent of plot sampling.

## Exports and verification

**Export CSV** records the selected visible window with model time in ms, x₁/x₂, sum/difference, actual historical input, parameters, and event labels. **Download PNG** captures all four plots with current parameter/time metadata. Neither export restarts the simulation.

```sh
node verify.cjs
node verify-interaction.cjs
```

`verify.cjs` checks the model/session equations, neutral/leaky/growing cases, pulse boundaries, exact updates, continuity, limits, and history. `verify-interaction.cjs` exercises the controller against the real session: presets, manual advances, playback, paused controls, parameter preservation, perturbations, exports, safety-stop recovery, and markup bindings. These executable checks do not substitute for actual desktop/phone browser inspection or download verification.

The layout, synchronized Canvas plots, independent playback, and export conventions reuse the approach of Greg's CBM Morris–Lecar, FitzHugh–Nagumo network, and slow-passage simulators. The equations and exact-mode solver here are specific to the CN neural-integrator lesson. See [simulation provenance](../provenance.json).
