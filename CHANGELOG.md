# Changelog

## Unreleased

### Added
- OIDC settings for password-free sign-in, automatic signup, automatic redirect, custom scopes and group-based roles.

## [0.1.0-beta.5] – 2026-12-06

Based on PleasePrintit 1.12.1. Includes everything of 0.1.0-beta.4 from earlier the same day.

### Added
- Spoolman: optional schedule for the import (Settings → Filaments). It only applies after one manual import; a new address starts over.
- Several 3D files per request (up to 20). Each file has to fit at least one active printer; assigning a request to a printer, the suggestion and automatic assignment check every file against that printer's build volume.
- Bambuddy sync with prices and stock, optionally on a schedule; used-up colours disappear, low stock is flagged (contributed by bucketphobia).
- A hint on how to put the app on the home screen of phones and tablets.

### Changed
- Drag and drop redesigned: a printer dock slides up from the bottom while you drag and stays visible as long as open requests are assigned; the list scrolls behind it. Each printer shows how many open requests it has.
- The dragged request follows the pointer as a card; printers that don't fit are greyed out. Esc cancels.
- Assigning no longer reloads the page; an animation shows the progress and “assigned” only appears once the server has saved it.

### Fixed
- The old drop bar took over the styles of the upload field and was far too large.
- Open redirect after sign-in (tab character in the `next` parameter), taken over from the core. Please update.

## [0.1.0-beta.3] – 2026-12-05

### Added
- System backup in the web interface (Settings → Workshop): download database and images, restore by upload after a reinstall (admin password required, up to 100 MB). 3D files are not included.
- Optional own mount for 3D files (`compose.models.yaml`, `MODELS_PATH`).
- Spoolman import (experimental): materials, colours, stock and prices. Friends no longer see used-up colours; a price is only replaced if Spoolman is higher or none was set.
- Saudi riyal (SAR) as a currency, contributed by bucketphobia.

### Fixed
- The default design is labelled turquoise instead of orange.

## [0.1.0-beta.2] – 2026-12-04

### Added
- Drag and drop in the request list: pull a new or planned request onto a printer to assign it (mouse only; printers that are too small are blocked).
- Optional picture per printer, shown in the drop bar, settings and statistics. Visible to the workshop only.

### Changed
- Statistics “per printer” use the full width, with the printers side by side.

## [0.1.0-beta.1] – 2026-12-04

First public beta of the Farm edition, based on PleasePrintit 1.9.0.

### Added
- Up to 20 printers, each with its own build volume; a file has to fit at least one active printer.
- Assign requests to printers, one queue per printer, filter and statistics per printer. Friends only ever see their position, never printer names.
- Loaded colours per printer; assignment by hand, as a suggestion or automatically.
- Sign-in with OpenID Connect (e.g. Authentik): new accounts only with an invite, existing accounts link and unlink in their profile.

### Fixed
- Links to `makerworld.com` are not fetched, as the site forbids automated retrieval.
