# Live Vercel audit

Checked on 2026-12-06 against [aurex-control.vercel.app](https://aurex-control.vercel.app).

The live alias is serving an older deployment. Its Vercel response reports a large cache age, and the HTML still contains the pre-polish preview values such as `3 tracks queued`, `0 risks found`, `Ticket #204`, and `Level 18`. It also retains the old floating `story-suite-cta` markup and does not expose the merged landing-page changes such as the six in-module CTAs and qualitative preview states.

The merged repository `main` is at commit `b8c56c8fa4ea6780d8c054b19f681c5d13d468b1` and contains those changes. No Vercel CLI, project configuration, deployment hook, or Vercel credential is available in this sandbox, so no preview or deployment was claimed.

The newly attached handoff mentions a `ReviewsGallery.tsx` attachment, but only the instruction text was available in the task attachments. The repository is a plain HTML/CSS/JavaScript project, not a TSX component project. The current local equivalent is `public/reviews-gallery.js`, which preserves the honest “REAL STORIES / COMING SOON” state. A trusted-server strip remains hidden because no real server names, icons, or `servers` data were supplied.

## Font sources used for the self-hosted follow-up

- Clash Display: https://www.fontshare.com/fonts/clash-display
- Satoshi: https://www.fontshare.com/fonts/satoshi
- Fontshare commercial-use license: https://www.fontshare.com/licenses/itf-ffl
- Instrument Serif: https://fonts.google.com/specimen/Instrument+Serif
- Instrument Serif font CSS source: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital,wght@0,400;1,400&display=swap
- JetBrains Mono font CSS source: https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap
