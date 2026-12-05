# Aurex design-polish handoff

## Scope

This pass keeps the existing plain HTML/CSS/JavaScript application and mock dashboard/server routes intact. It updates the public landing presentation only, on the `design-polish` branch.

## Changes

- Kept the arc/planet presentation and wide headline treatment, while adding a darker scrim and removing decorative glow treatments from the visible landing UI.
- Tightened the hero copy and removed the pill above the headline. The six bot chips now link to their module positions.
- Added one cyan signal accent across the module story and replaced invented preview counts, IDs, timings, and levels with qualitative states.
- Made module transitions exit at `opacity: 0` and `y: -24` before the next panel enters. Each module includes a command, reply state, and its own in-module “Add … to Discord” link.
- Replaced the right-side dot column with a single left rail on desktop and a top progress treatment below 1024px. The `02 / 06`-style counter remains in the module stage.
- Replaced repeated Why Aurex cards with a numbered editorial list and changed the comparison section to two plain text columns.
- Flattened public cards to dark surfaces with hairline borders, removed the final CTA teal orb, and preserved the honest “REAL STORIES / COMING SOON” copy.
- Added visible reduced-motion behavior: all module command/reply states remain readable and all panels are visible without animation.
- Fixed migrated auth anchors so they use the existing mock dashboard controller once, without duplicate modal listeners or a missing auth endpoint request.
- Extended `npm run build` to include `main.js`, `reviews-gallery.js`, and the imported public assets.

## Verification

Passed:

- `node --check main.js`
- `node --check script.js`
- `node --check server.js`
- `npm run lint`
- `npm run build`
- Local static asset requests for `/`, `/styles.css`, `/main.js`, `/reviews-gallery.js`, `/assets/wayglim-background.js`, `/assets/aurex-mark-white.svg`, and `/favicon.svg`
- Desktop 1440×900, iPad-landscape 1080×810, and iPhone 390×844 render checks
- Zero horizontal overflow at all three tested widths
- Six module shortcuts, six module invite links, Security content present, and one auth modal on CTA activation
- Reduced-motion panel visibility and command/reply readability
- No browser console errors or failed requests in the final local pass

The headless visual pass disables WebGL only for deterministic screenshots. The live preview itself still loads the existing Wayglim background script.

## Screenshots

Baseline captures are rendered from the clean `main` checkout in [`before/`](screenshots/before/). Revised captures are in [`after/`](screenshots/after/).

The revised set includes the hero, Music module, Security module, story/reviews, founder note, Why Aurex, final CTA, footer, tablet hero, and mobile hero. The baseline set includes desktop, tablet, and mobile hero/full-page captures.

## Skills and references

- Created and validated the custom [Aurex design-rules skill](../skills/aurex-design-rules/SKILL.md).
- Read the official Anthropic frontend-design skill from the specified repository folder; the repository copy used for review is `/tmp/anthropic-skills/skills/frontend-design/SKILL.md`. It was not installed through a Skills UI in this sandbox.
- Checked the installed Manus catalog for verifiable scroll-animation, accessibility/contrast-audit, and web-performance skills. No matching official Manus skill was available, so none was enabled.

## Deployment status

The repository is ready for commit and push from `design-polish`. A Vercel preview URL and merge status must only be added after the GitHub push and Vercel check succeed; no preview or merge is claimed by this file yet.
