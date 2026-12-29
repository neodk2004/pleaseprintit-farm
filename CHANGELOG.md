# Changelog

## [Unreleased]

## [1.5.0] – 2026-12-29

### Added
- **Printer maintenance:** a new workshop page with tasks per printer and an interval in days, split into overdue, coming up and done, with progress bars, notes and a history. The app reports due tasks once by e-mail, ntfy or push (from 8 a.m., can be switched off per task). Your farm printers are suggested in the forms, and renaming a printer takes its tasks and history along. Templates with guide values for 38 printer models, filter by printer, delete by press and hold.

## [1.4.1] – 2026-12-23

### Added
- **Interface (API) with tokens:** programs such as a script at the printer can set an order to "Planned" or "Printed" with `POST /api/v1/orders/{id}/status` (or by G-code file name) and report the **measured consumption** per filament and color in grams. The friend then sees **Cost (measured)** instead of the estimate, already in the status message. The workshop creates tokens with permissions under Settings → Preview & slicer; only a fingerprint is stored, the token is shown once and can be revoked. It works only in the `Authorization: Bearer …` header, never as a sign-in for the web interface, and the price and payment rules apply here too. A reference for developers is in [docs/API.md](docs/API.md).
- **Read orders (API):** the new permission `orders:read` lets `GET /api/v1/orders` (with filter and paging) and `GET /api/v1/orders/{id}` return the queue, so a script at the printer knows what is next. Email addresses, the internal note and payments are never included.
- **"Printing" and "failed" (API):** besides "planned" and "printed", a printer can report `druckt` and `fehlgeschlagen` (with a reason). This is only a print state on the order: the status stays "planned", friend and workshop see it in the order, and the workshop gets a notification for a failed print.
- **Failed prints count as consumption without being charged:** consumption reported with `fehlgeschlagen` costs the friend nothing but shows up for the workshop in the order and in the statistics ("Failed prints"). `GET /api/v1/usage` returns all measured consumption for programs that keep track of filament.
- **Webhook:** under Settings → Preview & slicer the workshop enters an address, e.g. for a home automation. The app reports new orders, status changes, print state and comments there, signed with a secret. If delivery fails, it keeps trying for about 22 hours, also after a restart. With a test message and a list of the latest deliveries.
- **Create orders (API):** with `orders:create`, `POST /api/v1/orders` creates an order by link, for a friend or the workshop. Without a link it becomes a placeholder to which the workshop attaches the file later. Filament, color and the friend's limit are checked as in the form.
- The reference for developers ([docs/API.md](docs/API.md)) covers everything new.

### Fixed
- **Update from 1.3.0:** anyone who had installed the briefly published 1.3.0 got an error on the start page after updating to 1.4.0 ("no such column: failed"). The missing columns in the usage table are now added at startup; existing data is kept.

## [1.2.1] – 2026-12-22

Idea and first implementation by ckaczor (core PR #42), thank you!

### Added
- **Note for the workshop:** friends can add an optional note when submitting a request and change it later from the request details, also after a rejection. The workshop can edit it too. Every change is kept in a history showing who changed it, when, and what it said before; the other side is notified. The note and its history carry over when a request is resubmitted, and the note when it is repeated.

## [1.2.0] – 2026-12-18

Idea by elpatron68 (push notifications straight in the app), thank you!

### Added
- **Browser push (Web Push):** friends switch on push for a device in their profile and receive status changes and messages from the workshop as notifications, without an extra app and without an account with any service. The workshop switches it on under Settings → Notifications and receives new print requests, comments and counter-offers, with its own pause switch. A friend's pause and notification level apply to push as well.
- It needs no new dependency and no setup: encryption (RFC 8291) and sender identification (VAPID) use `cryptography`, the key is created automatically and stored encrypted in the database. Messages go only to the push services of Google, Mozilla, Apple and Microsoft.
- Requirement: HTTPS (`PUBLIC_URL`). On iPhone and iPad (iOS 16.4 or later) the app must first be added to the home screen.
- The privacy page adds a paragraph as soon as a friend uses push.

### Fixed
- The redirect after sign-in now explicitly rejects addresses that contain a host (additional safeguard, the earlier check already worked).

## [1.1.5] – 2026-12-16

Reported and fixed by bucketphobia, thank you!

### Fixed
- Accept non-ASCII administrator passwords and reject invalid non-ASCII CSRF tokens without a server error.
- Limit backup password attempts across addresses for admin sessions.
- Keep login, invitation, password reset and backup password limits separate by purpose.
- Downloads handle line breaks in names restored from backups.
- ntfy access tokens with line breaks no longer interrupt notifications.
- G-code names with line breaks no longer interrupt downloads.
- Model names with line breaks no longer interrupt downloads.

### Security
- Protect sign-in forms and newly authenticated sessions against cross-site request forgery.
- Stored model and image references cannot delete or move files outside their directories.
- Stored G-code references cannot delete files outside the model directory.
- New invite and password reset codes use eight characters. Open five-character codes stay valid.
- A new password reset link invalidates earlier links for the same account.
- A password reset signs out other sessions for the same account.
- SSO sessions with group mapping require a new sign-in after 24 hours to refresh group permissions.
- Password reset mails are only sent when `PUBLIC_URL` is set, so a forged `Host` header can no longer choose where the link points. **Installations without `PUBLIC_URL` no longer send these mails**; the workshop can still create a password link under Users.

## [1.1.4] – 2026-12-15

Contributed by bucketphobia, thank you!

### Changed
- The search field is marked up as a search area.

### Fixed
- Invalid input no longer causes server errors: non-finite numbers in settings and credit, oversized or non-ASCII ids and quantities, dates with non-ASCII digits, malformed order and settings links, damaged 3MF files and malformed CFS or G-code tool ids. Very large ids in addresses show the not-found page.
- A server error now shows a log reference that matches the entry in the log.
- A started print stays assigned to the printer that received it, even if its assignment changes during the upload.
- A manual G-code untick is kept when the camera reports a finished print at the same time.
- Parallel G-code uploads cannot exceed the per-order limit, and rejected files are removed.
- Order page: the live picture, the photo of the finished print and the time-lapse reserve their space before they load, and the time-lapse shows a preview picture.
- Workshop list: a second finger or pen no longer interrupts dragging an order onto a printer.
- Profile: saving your notifications works again after sending a test message.

### Security
- Additional browser protection headers (COOP, CORP, Permissions-Policy), and signing out clears the browser cache for this site.

## [1.1.3] – 2026-12-15

### Security
- Linking an account to OpenID Connect: the protection against requests from other websites could be bypassed. Only installations with OIDC enabled were affected. Please update.

## [1.1.2] – 2026-12-14

Based on PleasePrintit 1.17.2.

### Changed
- G-code “printed”: the tick is now visible in front of each file, even while the row is collapsed.

## [1.1.1] – 2026-12-13

Based on PleasePrintit 1.17.1.

### Added
- “How it works”: a help page for beginners, readable without signing in, with the tabs FAQ, House rules and The printer (your own text, a table of technical data, largest print size, filaments in stock). Edit the texts under **Settings → Workshop**. The idea comes from elpatron68’s onboarding site, thank you!
- A start card for new friends and your own welcome text on the sign-in page.
- G-code “printed”: tick off each file by hand; when its printer reports “complete” through Moonraker, this happens by itself.
- Demo mode (`DEMO=1`) for a public showcase with locked settings, mail, links and new accounts.

### Changed
- The G-code list is compact and collapsible. Thanks to elpatron68 for the suggestion and the template.
- “Workshop” in the settings has a second row of tabs.
- “--” instead of the middle dot in headings, texts and e-mails.
- “Glas” design: real frosted glass with saturated, translucent surfaces over a wave graphic, light and dark.
- The second row of tabs reads as a sub level, the design picker shows tiles with a colour sample, secondary buttons no longer look disabled.

### Fixed
- Terminal, Wald, Blueprint: clipped menu items, filters and labels.
- Zeitung: figures sit on one baseline. Aurora: larger navigation icons. Panel: logo and workshop badge centred.
- The leading zero next to headings is gone.

## [1.0.0] – 2026-12-12

First stable release. The beta is over: the feature set of 0.1.0-beta.11 is unchanged, based on PleasePrintit 1.16.0.

### Changed
- `authlib` 1.9.11.
- The README no longer calls the edition a beta. It was developed and tested on one printer, so feedback from setups with several printers is still welcome.

### Upgrade
- From 0.1.0-beta.x: set the image to `ghcr.io/neodk2004/pleaseprintit-farm:1.0.0` (or `:latest`). The data stays as it is, take a backup first.

## [0.1.0-beta.11] – 2026-12-11

Based on PleasePrintit 1.16.0.

### Added
- Several G-code files per request (e.g. one per build plate, up to 20). Each file goes to the request's printer on its own and remembers its own CFS spool assignment.
- The privacy page adapts: if ntfy is used (for friends or for the workshop) or a friend has entered an Apprise address, a matching paragraph is appended to your own text (German, English, French). A hint appears where it is entered in the profile and in the settings.

### Changed
- Size check on upload: models that only fit the build volume when rotated are accepted, and 3MF projects with several plates are checked plate by plate. A model has to fit at least one active printer; each printer's own build volume counts. If the whole does not fit but every part does, there is only a notice and the workshop decides.
- Statistics: empty months are gone. Earlier years appear as one "Total 2025" row, the current year by month. This also applies on the profile.
- Interface polish: "Next step" sits above the 3D files on the request page, only "Accept" is bright orange, secondary actions are muted, small headings use normal case, the radio buttons in the profile line up, and the "no notifications" hint is a single line that no longer shows on the profile.
- Dependencies: `apprise` 2.4.0 and `cryptography` 51.0.1, checked with `pip-audit`.

## [0.1.0-beta.10] – 2026-12-09

Based on PleasePrintit 1.15.0.

### Added
- Notifications for friends (idea by elpatron68 in the core project, #32): in their profile each friend sets up email, ntfy (topic on the server the workshop enters under Settings → Notifications) or Apprise (Telegram, Discord, Slack, Pushover, Pushbullet). Anyone without a way sees a notice that they have to check the order themselves, and the workshop sees them marked “not notified” in the friends list.
- Notification levels per friend: every status change (default), only finished or rejected, or no status notifications. Messages, offers and assignments from the workshop always arrive. Level and pause apply to every way.
- Apprise only for services with a fixed target server, no `?` options, and the address is never shown again. With ntfy the friend only enters a topic.
- Store G-code with an order (upload, download, replace, remove) and send it later without a new file; it goes to the order's printer.
- New dependency: `apprise` 2.3.0.

## [0.1.0-beta.9] – 2026-12-08

Based on PleasePrintit 1.14.2.

### Changed
- Moonraker per printer: each printer in Settings → Printers has its own optional connection (address, go2rtc camera, API key). Sending G-code, CFS slots, the live picture, still picture and timelapse all use the printer the request is assigned to. With a single connected printer, unassigned requests go to it and are assigned on sending, so nothing changes for one K2.
- The queue shows the state of every connected printer, and the printer dock shows it per printer (printing with progress, idle, paused, error, offline). Printers are queried in parallel, so one offline printer does not slow down the page.
- A planned request that is not assigned to a connected printer shows which printers it can be assigned to instead of the send form.
- `MOONRAKER_API_KEY` in `.env` now applies to every printer without its own key; `MOONRAKER_API_KEY_<id>` sets one for a single printer.

### Upgrade
- The existing connection from 0.1.0-beta.8 (address, camera and the encrypted key) moves to the first active printer. With more than one printer, Settings shows a notice until you save a connection.

## [0.1.0-beta.8] – 2026-12-08

Based on PleasePrintit 1.14.2. Versions 0.1.0-beta.6 and 0.1.0-beta.7 were not released separately; everything is in this release.

### Added
- OIDC settings (contributed by bucketphobia): `LOCAL_LOGIN=false` for sign-in only through your provider, `OIDC_AUTO_CREATE_USERS` for accounts without an invitation, `OIDC_AUTOLOGIN` to go straight to the provider, `OIDC_SCOPES`, and `OIDC_GROUP_MAPPING` to give roles from the `groups` claim. Without these settings nothing changes. See the README.
- Order cost estimates: Settings → Workshop shows material costs alone or full costs, either with the simple surcharge or itemized (filament, electricity, labor, upkeep) from an estimated print time that can be overridden per order (contributed by bucketphobia).
- “Use estimate as price” on an order: one click turns the shown estimate into the fixed price (when “Pay in advance” is on).
- Friends can edit (title, quantity, filament) or delete their own request while it is still “new”; the workshop is notified. Editing stops once you have named a price; paid requests cannot be deleted.
- Creality K2 via Moonraker (optional, Settings → Printer): status in the queue, send sliced G-code from an accepted request and start it with the chosen CFS slot; still picture, timelapse and live view with a go2rtc camera (contributed by elpatron68). This connects one printer, independent of the farm's printer list.
- MakerWorld preview through its model API as an opt-in experiment (Settings → Connections → Link preview, off by default; MakerWorld's terms don't allow automated fetching, the choice is yours) (contributed by elpatron68).
- Spoolman: custom materials such as “PLA Basic” with name and density from Spoolman, multi-colour filaments show their first colour, price per kg as highest, average, lowest or not taken over; lower prices only when ticked.
- Assign a request you created yourself to a friend, once, under “From”. The friend sees it in their requests and gets an email; in credit mode, planned or finished requests are charged right away if the credit is enough (plan by elpatron68).

### Changed
- Credit is charged when you accept the order (status “Planned”), no longer when it is submitted.
- Spoolman remembers the filament ID: renames no longer create a second colour, colours whose filament disappears from Spoolman are hidden, colours added by hand stay as they are.
- The printer address is checked without a regular expression (code scanning hint).
- The Compose health checks call `/?autologin=0`, so they keep working with `OIDC_AUTOLOGIN=true`.

### Security
- CSRF protection: every form of a signed-in user carries a session token, also the printer dock and the preview upload. Reload open pages once after updating.
- The app refuses to start with `LOCAL_LOGIN=false` unless `OIDC_GROUP_MAPPING` names an admin group, so you cannot lock yourself out of the workshop.

### Fixed
- Models placed at an angle: the size check rotated the bounding box instead of the vertices, so a part that fits the bed diagonally in the slicer counted as too big. The check now measures the vertices (contributed by elpatron68).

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
