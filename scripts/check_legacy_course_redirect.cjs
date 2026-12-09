"use strict";
// Run the actual 404 script against browser-shaped locations, without a browser.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../_pages/404.md"), "utf8");
const scripts = [...source.matchAll(/<script id="legacy-cbm-course-redirect">([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1);
const script = scripts[0][1];
const origin = "https://gregconradismith.github.io";
const oldBase = "/cellular-biophysics-and-modeling-blog";
const newBase = "/nsci-apsc351-cellular-biophysics-and-modeling-blog";
let checks = 0;
function run(relative) {
  const current = new URL(relative, origin);
  const calls = [];
  const location = Object.freeze({
    pathname: current.pathname, search: current.search, hash: current.hash,
    replace(target) { calls.push(new URL(target, current).href); }
  });
  vm.runInNewContext(script, { window: Object.freeze({ location }) }, { timeout: 100 });
  return calls;
}
const redirects = [
  [oldBase, newBase],
  [oldBase + "/", newBase + "/"],
  [oldBase + "/?q=phase+plane&unit=2#lecture-9", newBase + "/?q=phase+plane&unit=2#lecture-9"],
  [oldBase + "?q=calcium#section-20", newBase + "?q=calcium#section-20"],
  [oldBase + "/lectures/lecture-1/", newBase + "/lectures/lecture-1/"],
  [oldBase + "/lectures/compartment-modeling/?q=efflux#section-32", newBase + "/lectures/compartment-modeling/?q=efflux#section-32"],
  [oldBase + "/readings/?required=1&unit=3#reading-19c-1", newBase + "/readings/?required=1&unit=3#reading-19c-1"],
  [oldBase + "/search/?q=phase%2Bplane&q=calcium+flux#results", newBase + "/search/?q=phase%2Bplane&q=calcium+flux#results"],
  [oldBase + "/downloads/lecture17A-narration.txt", newBase + "/downloads/lecture17A-narration.txt"],
  [oldBase + "/%E2%80%93%20figure/?q=%2F%3F%23#%E2%88%86", newBase + "/%E2%80%93%20figure/?q=%2F%3F%23#%E2%88%86"],
  [oldBase + "//elsewhere.example/path?next=https%3A%2F%2Felsewhere.example#//elsewhere.example", newBase + "//elsewhere.example/path?next=https%3A%2F%2Felsewhere.example#//elsewhere.example"]
];
for (const [input, expected] of redirects) {
  const calls = run(input);
  assert.deepEqual(calls, [origin + expected], input); checks++;
  assert.equal(new URL(calls[0]).origin, origin, input); checks++;
  assert.deepEqual(run(calls[0]), [], "No redirect loop after " + input); checks++;
}
const unchanged = [
  "/", "/404.html", "/missing-page/", "/__legacy_cbm_404_probe__/",
  "/cellular-biophysics-and-modeling/", "/cellular-biophysics-and-modeling/lectures/lecture-1/",
  newBase, newBase + "/", newBase + "/lectures/lecture-1/?q=flux#section-2",
  oldBase + "-archive/", oldBase + "ger/", oldBase + "%2Flectures/lecture-1/",
  "/Cellular-biophysics-and-modeling-blog/", "/other" + oldBase + "/",
  "/404.html?next=" + encodeURIComponent(oldBase + "/") + "#" + oldBase
];
for (const input of unchanged) { assert.deepEqual(run(input), [], input); checks++; }
assert.match(source, /permalink: \/404\.html/); checks++;
assert.equal(source.split("Sorry, but the page you were trying to view does not exist.").length, 2); checks++;
console.log(JSON.stringify({ status: "passed", checks, redirect_cases: redirects.length,
  unchanged_cases: unchanged.length, same_host_and_no_loop_checks: redirects.length,
  source: "_pages/404.md" }));
