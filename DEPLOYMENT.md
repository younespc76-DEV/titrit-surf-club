# OUAZZI SURF CLUB — Ubuntu Production Deployment Guide

> **Safety Reminder:** Never modify a live production server, firewall, or DNS records without explicit owner authorization. Replace all placeholder domains (`ouazzisurfclub.example.ma`) and environment credentials with verified production values.

---

## 1. Ubuntu Server Preparation (Ubuntu 22.04 / 24.04 LTS)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git build-essential nginx ufw certbot python3-certbot-nginx
```

Create a dedicated non-root application user:

```bash
sudo adduser --disabled-password --gecos "" ouazzi
sudo mkdir -p /var/www/ouazzi-surf-club
sudo chown -R ouazzi:ouazzi /var/www/ouazzi-surf-club
```

---

## 2. Node.js LTS Installation (Node 22 LTS via NodeSource)

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

---

## 3. Project Cloning & Dependency Installation

```bash
sudo -u ouazzi git clone <YOUR_PRIVATE_REPO_URL> /var/www/ouazzi-surf-club
cd /var/www/ouazzi-surf-club
sudo -u ouazzi npm ci --no-audit --no-fund
```

---

## 4. Environment Configuration & Supabase Setup

Copy the template and populate real credentials securely (`chmod 600`):

```bash
sudo -u ouazzi cp .env.example .env.local
sudo -u ouazzi nano .env.local
sudo chmod 600 /var/www/ouazzi-surf-club/.env.local
```

Mandatory production keys:
- `NEXT_PUBLIC_SITE_URL=https://ouazzisurfclub.example.ma`
- `NEXT_PUBLIC_SITE_MODE=prelaunch` (keep `prelaunch` until property, legal terms, and rates are confirmed)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only — never expose publicly)

### Database Migrations
Run in order in Supabase SQL Editor or via Supabase CLI:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_and_functions.sql`

Provision the initial `owner` account using `docs/ADMIN_SETUP.md`.

---

## 5. Production Build

```bash
cd /var/www/ouazzi-surf-club
sudo -u ouazzi npm run build
```

---

## 6. Process Supervision & Automatic Restart

### Option A: systemd Service (Recommended on Ubuntu LTS)

Create `/etc/systemd/system/ouazzi-surf-club.service`:

```ini
[Unit]
Description=OUAZZI SURF CLUB Next.js Production Server
After=network.target

[Service]
Type=simple
User=ouazzi
WorkingDirectory=/var/www/ouazzi-surf-club
EnvironmentFile=/var/www/ouazzi-surf-club/.env.local
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=HOSTNAME=127.0.0.1
ExecStart=/usr/bin/npm run start
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal
SyslogIdentifier=ouazzi-surf-club

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now ouazzi-surf-club
sudo systemctl status ouazzi-surf-club
```

### Option B: PM2

```bash
sudo npm install -g pm2
sudo -u ouazzi pm2 start npm --name "ouazzi-surf-club" -- start
sudo -u ouazzi pm2 save
pm2 startup systemd
```

---

## 7. Nginx Reverse Proxy & HTTPS (Let's Encrypt)

1. Copy the example configuration from `docs/nginx.conf.example`:
   ```bash
   sudo cp /var/www/ouazzi-surf-club/docs/nginx.conf.example /etc/nginx/sites-available/ouazzi-surf-club
   sudo nano /etc/nginx/sites-available/ouazzi-surf-club   # Replace placeholder domain
   sudo ln -s /etc/nginx/sites-available/ouazzi-surf-club /etc/nginx/sites-enabled/
   sudo rm -f /etc/nginx/sites-enabled/default
   ```
2. Configure Domain DNS records (`A` and optional `AAAA` records for `@` and `www` pointing to your Ubuntu server public IP).
3. Issue TLS certificate via Certbot:
   ```bash
   sudo certbot --nginx -d ouazzisurfclub.example.ma -d www.ouazzisurfclub.example.ma
   sudo nginx -t && sudo systemctl reload nginx
   ```
4. Verify automatic renewal timer:
   ```bash
   sudo systemctl status certbot.timer
   ```

---

## 8. Firewall Configuration (UFW)

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status verbose
```

Port `3000` remains bound strictly to `127.0.0.1` and is never exposed directly to the public internet.

---

## 9. Optional Docker Deployment

```bash
docker compose up -d --build
docker compose logs -f ouazzi-web
```

---

## 10. Log Management, Backups, Updates & Rollback

### Log Inspection
```bash
sudo journalctl -u ouazzi-surf-club -n 100 --no-pager
sudo tail -n 100 /var/log/nginx/error.log
```

### Backup Strategy
- **Database:** Enable automated daily Supabase PITR/snapshots AND schedule encrypted `pg_dump` exports to off-server storage.
- **Media:** Mirror Supabase Storage buckets and local `/var/www/ouazzi-surf-club/public/` assets daily.
- **Config:** Back up `/etc/nginx/sites-available/ouazzi-surf-club` and encrypted `.env.local` in a secure secrets vault.

### Zero-Friction Updates
```bash
cd /var/www/ouazzi-surf-club
sudo -u ouazzi git fetch origin
sudo -u ouazzi git checkout main
sudo -u ouazzi git pull --ff-only
sudo -u ouazzi npm ci --no-audit --no-fund
sudo -u ouazzi npm run build
sudo systemctl restart ouazzi-surf-club
curl -fsS http://127.0.0.1:3000/api/health
```

### Rollback Procedure
```bash
cd /var/www/ouazzi-surf-club
sudo -u ouazzi git log --oneline -n 5
sudo -u ouazzi git checkout <PREVIOUS_KNOWN_GOOD_COMMIT>
sudo -u ouazzi npm ci --no-audit --no-fund
sudo -u ouazzi npm run build
sudo systemctl restart ouazzi-surf-club
```
