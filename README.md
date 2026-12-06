# ARUS INVITE

**Beautiful Beginnings.** � premium digital wedding invitations by ARUS LOGIC.

This is a dependency-free static MVP for GitHub Pages. It includes the marketing landing page and one shared invitation renderer. No checkout, account system, guestbook storage, or Cloudflare production API is enabled.

## Run locally

Serve this folder over HTTP (ES modules do not run from `file://`):

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. Template demos use URLs such as `invite.html?template=garden&color=forest`.

## Project map

- `index.html`, `assets/css/main.css`, `assets/js/main.js` � sales landing page and interactive catalogue.
- `invite.html`, `assets/css/invite.css`, `assets/js/invite.js` � one shared, query-configured invitation engine.
- `assets/js/catalog.js` � template descriptions and five color palettes per design.
- `worker/` � Cloudflare Workers/D1 integration scaffold and initial schema for a later phase; it is not part of the static runtime.
- `.github/workflows/pages.yml` � manually triggered GitHub Pages deployment workflow, so a source push does not deploy before review.

## Included in the demo

- Three distinct invitation treatments and five selectable palettes each.
- Animated envelope reveal, keyboard accessible controls, responsive layout, countdown, location links, share action and a gentle Web Audio ambient tone initiated only after a visitor taps Play.
- RSVP prepares a WhatsApp message. Change the demo destination in `assets/js/invite.js` and the order links in `index.html` before taking real bookings.
- Gallery is a composition preview; no couple photographs are included.
- Guestbook is explicitly marked as pending D1 integration. The static site does not collect or persist guest messages.

## Before publishing real invitations

Move wedding content and contact details into per-invitation JSON/configuration, provide approved couple photos and licensed audio if a recorded track is preferred, configure each couple's RSVP recipient, and implement Worker validation/rate limits plus D1 migrations. Keep private guest data out of GitHub Pages source. Review the price and WhatsApp copy for each sale.

## Deployment

The Pages workflow publishes the repository root to GitHub Pages. Enable GitHub Actions as the Pages source in repository settings once the repository exists. No deploy is run by this local build.
