# NP Corporation — Deployment Runbook

Static-leaning Next.js site. No backend, no database — just the web app behind
Nginx and a Cloudflare Tunnel.

```
Cloudflare Tunnel (TLS at edge)
        │  http://localhost:80
        ▼
     Nginx ──/──────────► Next.js  127.0.0.1:3001   (np-web.service)
```

On-server layout:

```
~/np/apps/web    Next.js + node_modules + .next     (np-web.service)
```

---

## 0. Prerequisites on the box

- Ubuntu, Node 20.x+, `nginx`, `cloudflared` active.
- SSH access as `niry`. Most install steps need `sudo`.

## 1. Ship the code (from the dev machine)

Stage into a scratch dir so the live site keeps serving while you build:

```bash
# from the repository root
tar czf - --exclude=node_modules --exclude=.next --exclude=.git --exclude=.env --exclude='.env.*' . \
  | ssh homeserver 'rm -rf ~/np/web-stage && mkdir -p ~/np/web-stage && tar xzf - -C ~/np/web-stage'
```

## 2. Build on the server

The site needs no secrets to build. If you add any `NEXT_PUBLIC_*` values later,
write them to `~/np/web-stage/.env.production` first.

```bash
# Use `npm install`, not `npm ci`, if the committed lockfile drifts from the
# registry's transitive resolution.
ssh homeserver 'cd ~/np/web-stage && npm install --no-audit --no-fund && npm run build'
```

## 3. Atomic swap + restart  *(brief downtime)*

Copy the unit file (this directory) to the server's `/tmp`:

```bash
scp deployment/np-web.service homeserver:/tmp/
```

```bash
ssh homeserver 'bash -s' <<'EOF'
sudo install -m0644 /tmp/np-web.service /etc/systemd/system/np-web.service
sudo systemctl stop np-web
[ -d ~/np/apps/web ] && mv ~/np/apps/web ~/np/apps/web.bak    # rollback point
mkdir -p ~/np/apps && mv ~/np/web-stage ~/np/apps/web
sudo systemctl daemon-reload
sudo systemctl enable --now np-web
EOF
```

## 4. Nginx (only if changed)

`nginx_np.conf` pins `X-Forwarded-Proto https` (Cloudflare terminates TLS; Nginx
is reached over plain http). Install it, `sudo nginx -t`, reload.

## 5. Verify

```bash
for u in https://npcorporation.com/ https://npcorporation.com/products https://npcorporation.com/contact; do
  curl -s -o /dev/null -w "$u -> %{http_code}\n" "$u"; done
systemctl is-active np-web nginx cloudflared
```

## Rollback

```bash
ssh homeserver 'sudo systemctl stop np-web; \
  mv ~/np/apps/web ~/np/apps/web.bad && mv ~/np/apps/web.bak ~/np/apps/web; \
  sudo systemctl start np-web'
```
