# PleasePrintit Farm (beta)

The edition of [PleasePrintit](https://github.com/neodk2004/pleaseprintit) for **more than one 3D printer**: friends submit print requests, you spread them over your printers and work through them in order. Self-hosted, one container, SQLite, no cloud.

> **Beta.** The author owns only one printer, so this edition needs your testing. Back up your data, and please [open an issue](https://github.com/neodk2004/pleaseprintit-farm/issues) (English or German) with what works and what does not.

**Deutsch:** Die Edition für mehrere Drucker, noch als Beta. Der Autor hat selbst nur einen Drucker und freut sich über Tester. Rückmeldungen gern auf Deutsch als [Issue](https://github.com/neodk2004/pleaseprintit-farm/issues). Die Oberfläche ist auf Deutsch, Englisch und Französisch.

<p align="center">
  <img src="docs/drag-and-drop.png" alt="Request queue with a printer dock at the bottom: drag a request onto one of the printers to assign it" width="80%">
</p>
<p align="center"><sub>Assign requests by dragging them onto a printer. Demo data.</sub></p>

## What Farm adds
- Up to **20 printers**, each with its own build volume
- **Assign** requests (also by **drag and drop** in the list), one queue per printer, filter and statistics per printer
- Optional **picture** per printer
- **Loaded colours** per printer, assignment by hand, as a suggestion or automatically (fits the bed, has the colour, shortest queue)
- Friends only see their **position**, never printer names
- **Sign-in with OpenID Connect** (e.g. Authentik) in addition to invite and password

## Spoolman, backup and storage
- **Spoolman** (experimental): enter its address under Settings → Connections, then “Import from Spoolman” under Filaments, by click or on a schedule. Custom materials, renames and removed filaments are followed; a login in front of Spoolman is not supported.
- **System backup** under Settings → Workshop: database and images, without 3D files, up to 100 MB. Friends sign in again after a restore.
- **3D files on their own drive:** stop the app, move `data/models`, `chown` the folder to uid 1000, set `MODELS_PATH` and `COMPOSE_FILE=compose.yaml:compose.models.yaml` in `.env`.

Everything else works like the base app: see its [README](https://github.com/neodk2004/pleaseprintit/blob/main/README.en.md) and [manual](https://github.com/neodk2004/pleaseprintit/blob/main/docs/MANUAL.md). Where those mention image or repository names, use the ones below.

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

New accounts still need an invite. Existing users link their account in their profile. The `admin` account signs in with its password only. Tested with Authentik 2026.8.7.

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
