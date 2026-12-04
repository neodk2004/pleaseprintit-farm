# Changelog

## [0.1.0-beta.1] – 2026-12-04

First public beta of the Farm edition, based on PleasePrintit 1.9.0.

### Added
- Up to 20 printers, each with its own build volume; a file has to fit at least one active printer.
- Assign requests to printers, one queue per printer, filter and statistics per printer. Friends only ever see their position, never printer names.
- Loaded colours per printer; assignment by hand, as a suggestion or automatically.
- Sign-in with OpenID Connect (e.g. Authentik): new accounts only with an invite, existing accounts link and unlink in their profile.

### Fixed
- Links to `makerworld.com` are not fetched, as the site forbids automated retrieval.
