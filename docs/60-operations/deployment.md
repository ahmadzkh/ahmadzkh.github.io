---
title: GitHub Pages Build & Deployment Runbook
status: active
owner: Ahmad Zaky Humami
last_verified: 2026-12-01
code_paths:
  - .github/workflows/deploy.yml
  - vite.config.ts
  - package.json
---

# Deployment Runbook

## 1. Automated Pipeline
Pushing commits to `main` triggers [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml):
1. Checks out `main` on `ubuntu-latest` with Node 24 and npm cache.
2. Runs deterministic dependency install (`npm ci`).
3. Runs static lint gate (`npm run lint`) and production build (`npm run build`).
4. Publishes `dist/` (including `.nojekyll`) via force-push to `master` serving `https://ahmadzkh.github.io`.

## 2. Local Verification Before Push
```powershell
npm run lint
npm run build
npm run preview
```
