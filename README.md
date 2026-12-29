# PleasePrintit Farm

The edition of [PleasePrintit](https://github.com/neodk2004/pleaseprintit) for **more than one 3D printer**: friends submit print requests, you spread them over your printers and work through them in order. Self-hosted, one container, SQLite, no cloud.

> **Tested on one printer.** The author owns only one printer, so setups with several printers depend on your feedback. Back up your data, and please [open an issue](https://github.com/neodk2004/pleaseprintit-farm/issues) (English or German) with what works and what does not.

**Deutsch:** Die Edition für mehrere Drucker. Der Autor hat selbst nur einen Drucker und freut sich über Rückmeldungen aus Setups mit mehreren. Rückmeldungen gern auf Deutsch als [Issue](https://github.com/neodk2004/pleaseprintit-farm/issues). Die Oberfläche ist auf Deutsch, Englisch und Französisch.

<p align="center">
  <img src="docs/assign-printers.webp" alt="Animation: three requests are dragged from the queue onto the printers K2 and H2D in the printer dock; a model that is too big for the Mini does not fit there" width="80%">
</p>
<p align="center"><sub>Assign requests by dragging them onto a printer. Models that do not fit a printer cannot be dropped there. Demo data.</sub></p>

<p align="center">
  <img src="docs/queue-dark.png" alt="Request queue with the assigned printer shown on every request and the printer dock with the number of waiting requests" width="49%">
  <img src="docs/order-assign-dark.png" alt="Request page with the 3D preview, a check against the build volume and the printer assignment with a suggestion" width="49%">
</p>
<p align="center"><sub>Left: the queue with a printer on every request. Right: a request with a suggested printer.</sub></p>
<p align="center">
  <img src="docs/printers-light.png" alt="Settings: your printers, each with its own name and build volume" width="60%">
</p>
<p align="center"><sub>Up to 20 printers, each with its own build volume. Light theme shown here, there is a dark one too.</sub></p>

## What Farm adds
- Up to **20 printers**, each with its own build volume
- **Assign** requests (also by **drag and drop** in the list), one queue per printer, filter and statistics per printer
- Optional **picture** per printer
- **Loaded colours** per printer, assignment by hand, as a suggestion or automatically (fits the bed, has the colour, shortest queue)
- **Maintenance** per printer: tasks with an interval in days, sorted into overdue, coming up and done, with a history and a reminder by e-mail, ntfy or push. Your printers are suggested in the form, renaming one takes its tasks along. Templates with guide values for 38 printer models

  ![Maintenance list](docs/maintenance.png)
- Friends only see their **position**, never printer names
- **Sign-in with OpenID Connect** (e.g. Authentik) in addition to invite and password

## Spoolman, backup and storage
- **Spoolman** (experimental): enter its address under Settings → Connections, then “Import from Spoolman” under Filaments, by click or on a schedule. Custom materials, renames and removed filaments are followed; a login in front of Spoolman is not supported.
- **System backup** under Settings → Workshop: database and images, without 3D files, up to 100 MB. Friends sign in again after a restore.
- **3D files on their own drive:** stop the app, move `data/models`, `chown` the folder to uid 1000, set `MODELS_PATH` and `COMPOSE_FILE=compose.yaml:compose.models.yaml` in `.env`.

Everything else works like the base app: see its [README](https://github.com/neodk2004/pleaseprintit/blob/main/README.en.md) and [manual](https://github.com/neodk2004/pleaseprintit/blob/main/docs/MANUAL.md). The token API for scripts at the printer is described in [docs/API.md](docs/API.md). Where those mention image or repository names, use the ones below.

## Getting started

```sh
git clone https://github.com/neodk2004/pleaseprintit-farm.git
cd pleaseprintit-farm
cp .env.example .env        # then change ADMIN_PASSWORD and SECRET_KEY
mkdir -p data backups
sudo chown 1000:1000 data backups   # Linux only
docker compose up -d
```

Open `http://<your-host>:8080` and sign in as **admin**. Add your printers under **Settings → Printer**, tick the loaded colours and choose how requests are assigned.

Behind a reverse proxy, keep the app port reachable only through the proxy (for example `"127.0.0.1:8080:8000"` in `compose.yaml` if the proxy runs on the same host) and set `PUBLIC_URL` to the public HTTPS address. Without `PUBLIC_URL`, "Forgot password?" sends no mail.

## Sign-in with OpenID Connect (optional)

1. At your provider, create a **confidential** OAuth2/OpenID client with the scopes `openid` and `profile`.
2. Set the redirect URI to `<address of this app>/sso/callback`.
3. In `.env`:
   ```
   OIDC_ISSUER=https://auth.example.org/application/o/pleaseprintit/
   OIDC_CLIENT_ID=...
   OIDC_CLIENT_SECRET=...
   OIDC_NAME=Authentik
   PUBLIC_URL=https://print.example.org
   ```
4. `docker compose up -d`

By default, new accounts need an invitation, existing users can link their identity in their profile, and the built-in `admin` account uses its password.

| Setting | Default | Behavior |
| --- | --- | --- |
| `LOCAL_LOGIN` | `true` | Set to `false` for OIDC-only sign-in, including for administrators. Requires an `admin` group in `OIDC_GROUP_MAPPING`, otherwise the app does not start. Link existing accounts and verify OIDC admin access before switching. |
| `OIDC_AUTO_CREATE_USERS` | `false` | Set to `true` to create an account at first successful OIDC sign-in without an invitation. |
| `OIDC_AUTOLOGIN` | `false` | Set to `true` to redirect visitors to the provider from the sign-in page. Open `/?autologin=0` to show the sign-in page directly. |
| `OIDC_SCOPES` | `openid profile` | Space-separated scopes to request. Include `openid` and add the scope your provider needs to send groups, if applicable. |
| `OIDC_GROUP_MAPPING` | unset | JSON object with `admin` and/or `user` arrays of exact group names from the ID token's `groups` claim. |

For example, in `.env`:

```dotenv
OIDC_GROUP_MAPPING='{"admin":["farm-admins"],"user":["farm-users","friends"]}'
```

With a mapping, an admin match takes precedence and identities without a matching group cannot sign in. An explicit `{}` therefore denies all OIDC sign-ins. Roles are checked at OIDC sign-in. Without a mapping, OIDC users receive the regular user role. Mapping a role does not bypass the invitation requirement unless automatic account creation is enabled. With local sign-in disabled, `ADMIN_PASSWORD` is still required to confirm backup downloads and restores.

## Coming from PleasePrintit

Make a backup first. Use the same `data` folder and `.env`: the database is extended automatically and your build volume becomes “Drucker 1”. Going back was tested with PleasePrintit 1.9.0 right after the upgrade; it has not been tested once printers are assigned or SSO accounts exist.

## Known limitations
- Only the default design uses the turquoise Farm colour; other designs keep their own colours (the “FARM” badge stays). App icons and e-mails are still orange.
- Drag and drop needs a mouse; on touch devices assign inside the request.
- The queue counts requests, not print time.
- No printer control or live status.

## Updates and security
`docker compose pull && docker compose up -d`. Report security issues privately, see [SECURITY.md](SECURITY.md).

## License
[MIT](LICENSE). Bundled: three.js (MIT), occt-import-js (LGPL-2.1, unmodified). Python packages installed into the image include Flask, Authlib, joserfc (BSD-3-Clause) and Requests (Apache-2.0).
