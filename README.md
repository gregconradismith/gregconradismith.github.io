# Greg Conradi Smith Academic Website

This repository contains the source for my academic website:

https://gregconradismith.github.io/

The site is built with [Academic Pages](https://academicpages.github.io/), a GitHub Pages template for academic websites, which is based on the [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) Jekyll theme.

## Publishing

GitHub Pages uses **GitHub Actions** as its publishing source. The
`Publish academic website` workflow in `.github/workflows/pages.yml` builds
and deploys pushes to `main`; it can also be started from the Actions tab.
It uses GitHub's Jekyll Pages builder, uploads the generated `_site` artifact,
and deploys only after the build succeeds. A deployment failure fails the run.
Active deployments finish before the next queued deployment starts.

Keep Pages set to GitHub Actions rather than switching back to publishing
from a branch. That older mode creates a separate, GitHub-managed workflow;
one such run reported `startup_failure` even though all its jobs succeeded.
The explicit workflow makes the publishing steps version-controlled.

## Codex Coordination

Codex session state is tracked in `.codex/handoff.md`; durable decisions and task history may also appear in `.codex/` when useful.
