# Deploying chronodec.com to your VPS

Pipeline: **push to `main` → GitHub Actions lints and type-checks → builds a Docker image → pushes it to GitHub Container Registry (GHCR) → SSHes into the VPS → pulls the image and restarts it.** Caddy in front of the app handles HTTPS (Let's Encrypt) automatically.

```
GitHub (main) ──► Actions: lint + tsc ──► build image ──► ghcr.io
                                                           │
                                  SSH deploy ◄─────────────┘
                                      ▼
VPS:  Caddy (80/443, auto-HTTPS) ──► Next.js app (port 3000, internal only)
```

Assumptions (tell me if any are wrong): Ubuntu 22.04/24.04 VPS with root SSH access, the code lives on GitHub, and `chronodec.com` DNS can be edited.

## What was added to the project

| File | Purpose |
| --- | --- |
| `client/Dockerfile`, `client/.dockerignore` | Multi-stage build, small non-root image, health check |
| `client/next.config.ts` | `output: "standalone"` for the Docker image |
| `docker-compose.yml` | Production stack: app + Caddy |
| `deploy/Caddyfile` | HTTPS for `chronodec.com`, `www` → apex redirect, gzip/zstd, cache headers |
| `deploy/server-setup.sh` | One-time VPS setup: Docker, firewall, fail2ban, deploy user |
| `.github/workflows/ci.yml` | Lint, type-check and build on pull requests and non-main branches |
| `.github/workflows/deploy.yml` | Build image, push to GHCR, deploy over SSH, health-check |
| `.gitignore` (root) | Keeps `.env*`, `node_modules`, `.next` and `image-originals/` out of git |

## One-time setup

### 1. DNS
At your domain registrar / DNS host, create:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `<your VPS IPv4>` |
| A | `www` | `<your VPS IPv4>` |
| AAAA (optional) | `@` and `www` | `<your VPS IPv6>` |

Wait for it to propagate (`nslookup chronodec.com`). Caddy can only get a certificate once DNS points at the server.

### 2. Prepare the VPS
SSH in as root and run the setup script:

```bash
scp deploy/server-setup.sh root@<VPS_IP>:/root/
ssh root@<VPS_IP> "bash /root/server-setup.sh"
```

It installs Docker, creates a `deploy` user, opens only ports 22/80/443, and enables fail2ban and automatic security updates.

### 3. Create a deploy SSH key
On your own computer:

```bash
ssh-keygen -t ed25519 -C "github-actions-chronodec" -f chronodec_deploy -N ""
```

- Put the contents of `chronodec_deploy.pub` in `/home/deploy/.ssh/authorized_keys` on the VPS.
- Keep `chronodec_deploy` (the private key) for the next step. **Never commit it.**

### 4. Put the code on GitHub
From the `chrono-site` folder:

```bash
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

(The first push to `main` starts a deploy, so do step 5 first if you want it to succeed immediately.)

### 5. GitHub secrets and variables
Repo → **Settings → Secrets and variables → Actions**.

**Secrets**

| Name | Value |
| --- | --- |
| `VPS_HOST` | VPS IP address (or `chronodec.com` once DNS is set) |
| `VPS_USER` | `deploy` |
| `VPS_SSH_KEY` | full contents of the private key file `chronodec_deploy` |
| `VPS_SSH_PORT` | only if SSH is not on port 22 |

**Variables** (optional, baked into the site at build time; leave blank to omit from structured data)

`NEXT_PUBLIC_SITE_URL` (defaults to `https://chronodec.com`), `NEXT_PUBLIC_ADDRESS_STREET`, `NEXT_PUBLIC_ADDRESS_POSTAL_CODE`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_SOCIAL_LINKS`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`.

Also create an **Environment** named `production` (Settings → Environments). You can require manual approval there if you want a gate before each deploy.

### 6. GHCR access from the VPS
The deploy job logs in to GHCR using the workflow's own token for each deploy, so no extra token is needed. The first run publishes the package as **private**, which is fine.

## Day-to-day

- **Deploy:** merge or push to `main`. Watch the run in the repo's Actions tab.
- **Pull requests:** `ci.yml` runs lint, type-check and a full production build.
- **Roll back:** on the VPS, `cd /opt/chronodec`, edit `.env` to an older tag (`IMAGE=ghcr.io/<owner>/chronodec-site:<old-commit-sha>`), then `docker compose pull app && docker compose up -d`. Or re-run an older successful deploy from the Actions tab.
- **Logs:** `docker logs -f chronodec-app` and `docker logs -f chronodec-caddy`
- **Status:** `docker compose ps` in `/opt/chronodec`

## Checks after the first deploy

1. `https://chronodec.com` loads and `https://www.chronodec.com` redirects to it.
2. `https://chronodec.com/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/opengraph-image` all open.
3. Google [Rich Results Test](https://search.google.com/test/rich-results) on the home and About pages.
4. [PageSpeed Insights](https://pagespeed.web.dev/) for mobile and desktop.
5. Google Search Console: add a **Domain** property for `chronodec.com` (verify with a DNS TXT record), then submit `https://chronodec.com/sitemap.xml`. Do the same in Bing Webmaster Tools.
6. Create and verify a Google Business Profile for Kandy (name, address and phone must match the site).

## Optional hardening

- Disable SSH password login and root login in `/etc/ssh/sshd_config` (`PasswordAuthentication no`, `PermitRootLogin no`) once your key works.
- Put Cloudflare in front (orange cloud) for a CDN and DDoS protection. Use SSL mode **Full (strict)**.
- Take regular VPS snapshots. The site has no database, so the image plus this repo is the whole system.
