# Changelog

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
