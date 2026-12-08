# Steam Superx

A tiny, privacy‑friendly Chrome extension that lets you **compact the Steam store header and hide the clutter** — breadcrumbs, live‑broadcast bar, discovery queue, and dozens of homepage / app‑page sections — each with its own toggle.

No accounts, no analytics, no network requests. Everything runs locally and your preferences sync via `chrome.storage.sync`.

> Not affiliated with Valve. Steam and the Steam logo are trademarks of Valve Corporation.

## Features

**Header & navigation**
- Compact the 104px global header to 52px (or 44px "extra‑compact", hides wallet balance)
- Hide the "Install Steam" button

**Discovery queue**
- Hide the Discovery Queue widget, "Next in Queue" buttons and queue menu links
- Optionally block `/explore/` queue pages entirely (redirects to the store home)

**App page**
- Hide "All Games > …" breadcrumbs and the Live / broadcasting bar
- Hide "Open in desktop app" banner, What Curators Say, customer reviews, related items,
  DLC list, bundle boxes, demo button, legal/DRM notice, AI/mature disclosure,
  system requirements, languages table, features/specs list, share/embed row,
  links & info, recommendation reasons, Early Access banners, recent events

**Homepage**
- Hide Featured & Recommended carousel, Discounts & Events, Interactive Recommender,
  Deep Dive, New & Trending/Top Sellers tabs, right sidebar, wishlist/tags blocks,
  Recently Updated, recommended creators, community recommendations, sale carousels,
  gift‑card banner and footer

Every option is independent and defaults to a sensible value (cleanup on, extra hides off).
Changes apply instantly to open tabs.

## Install (unpacked)

1. Clone / download this repository.
2. **Generate the icons:** open `icons.html` in Chrome and click the four download
   buttons, saving the PNGs into an `icons/` folder (16/32/48/128).
3. Go to `chrome://extensions`, enable **Developer mode**, click **Load unpacked**
   and select the folder.
4. Pin the icon; click it to open the toggle panel.

## How it works

- A content script runs at `document_start` on `store.steampowered.com` and injects a
  single `<style>` element, so changes apply before first paint and also cover elements
  Steam injects later via React.
- Legacy queue nodes are additionally removed with a `MutationObserver`; React‑owned
  nodes are only CSS‑hidden to avoid breaking the page.
- Toggles are stored in `chrome.storage.sync`; the content script listens for changes
  and re‑applies live.

## Permissions & privacy

- `storage` — save your toggles (synced across your browsers).
- Host access to `store.steampowered.com` only.
- **No data collection, no external requests.**

## Maintenance note

Selectors target the current Steam markup (2026 "v7" store). If Valve redesigns a
section, a toggle may stop matching — it fails safe (nothing breaks). Update the
selector lists in `content.js` (`HIDE_MAP`) and the icon path in `icons.html` as needed.

## Contributing

PRs welcome — especially new hide targets and selector fixes. Keep new options
default‑off and add them to `DEFAULTS`, `HIDE_MAP`, `LABELS` and `GROUPS`.

## License

MIT