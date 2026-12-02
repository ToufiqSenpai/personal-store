# Payload TanStack Blank Template

This TanStack Start template comes configured with the bare minimum to get started on anything you need.

## Quick start

This app uses PostgreSQL (Neon) for both Payload and Mastra storage, and Cloudflare R2 for media uploads. In production it is served through a Cloudflare Tunnel.

## Quick Start - local setup

To spin up this template locally, follow these steps:

### Clone

After you click the `Deploy` button above, you'll want to have standalone copy of this repo on your machine. If you've already cloned this repo, skip to [Development](#development).

### Development

1. First [clone the repo](#clone) if you have not done so already
2. `cd my-project && cp .env.example .env` and fill in the values: `DATABASE_URL` from Neon, `PAYLOAD_SECRET`, and the `R2_*` variables for media storage.

3. `bun install && bun run dev` to install dependencies and start the dev server
4. open `http://localhost:3000` to open the app in your browser

That's it! Changes made in `./src` will be reflected in your app. Follow the on-screen instructions to login and create your first admin user. Then check out [Production](#production) once you're ready to build and serve your app, and [Deployment](#deployment) when you're ready to go live.

#### Docker (Optional)

`docker compose up -d` builds and runs the production image locally. The app is reachable at `http://localhost:8080` (and at `http://<tailscale-ip>:8080` from other tailnet devices); Cloudflare Tunnel is only needed on the server.

## Production

To build and serve the template in production mode, run `bun run build && bun run start`. Production uses Elysia on Bun ([server/index.ts](server/index.ts)) to serve `dist/client` and forward dynamic requests to the TanStack Start handler.

### Mastra Studio

Mastra is mounted on the same Elysia server at `/api/mastra` through a custom v2 adapter ([server/mastra-elysia-adapter.ts](server/mastra-elysia-adapter.ts)); the Mastra entry point is [src/mastra/index.ts](src/mastra/index.ts).

1. Set `OPENAI_API_KEY` in `.env` (the example agent uses `openai/gpt-5.4-mini`).
2. Start the app: `bun run start` (or `bun run dev` for Vite, which does **not** include Mastra).
3. In another terminal, run `bun run studio` and open `http://localhost:4111`.

The studio script points Studio at `localhost:3000` with API prefix `/api/mastra`. If you change the app port, pass matching `--server-port` / `--server-api-prefix` flags to `mastra studio`.

Mastra uses `@mastra/pg` with the `mastra` schema in the same Neon database as Payload.

## How it works

The Payload config is tailored specifically to the needs of most websites. It is pre-configured in the following ways:

### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- #### Users (Authentication)

  Users are auth-enabled collections that have access to the admin panel.

  For additional help, see the official [Auth Example](https://github.com/payloadcms/payload/tree/main/examples/auth) or the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.

- #### Media

  This is the uploads enabled collection. It features pre-configured sizes, focal point and manual resizing to help you manage your pictures.

### Docker

`docker compose up -d` builds and runs the app from the Dockerfile. Set `DATABASE_URL`, `PAYLOAD_SECRET`, and the `R2_*` variables in `.env` first. The compose file also runs `cloudflared`; set `TUNNEL_TOKEN` on the server (locally you can leave it empty and just run `bun run dev`).

## CI/CD and deployment

Pushes to `main` run `.github/workflows/ci-cd.yml`:

1. `verify`: lint, typecheck, build.
2. `build-and-push`: builds the Docker image and pushes it to `ghcr.io/<owner>/<repo>`.
3. `deploy`: SSHs into the VPS, pulls the new image, and restarts the compose stack.

Migrations are intentionally **not** run in CI: Payload prompts interactively when a database was previously pushed in dev mode, and force-accepting can drop tables. Run `bun run migrate` manually from your local checkout against Neon (answer the prompt deliberately) once, and after every migration-generating change. The production image does not include the migration files, so do not try to run it inside the `payload` container.

Required GitHub secrets: `GHCR_USERNAME`, `GHCR_TOKEN` (PAT with `read:packages`, `write:packages`), `SSH_HOST` (Tailscale IP or MagicDNS name of the VM), `SSH_USER`, `SSH_PASSWORD`, `DEPLOY_PATH`, `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`. Add a `production` environment if you want an approval gate before deploy.

The deploy job joins the tailnet as an ephemeral node via `tailscale/github-action@v4`. Create a Tailscale OAuth client with scopes **Devices: Core Write** and **Keys: Auth Keys Write**, tagged `tag:ci`, and add a tailnet ACL grant allowing `tag:ci` to reach the VM on port 22. Password authentication must be enabled in the VM's `sshd_config`.

On the VPS, create the `DEPLOY_PATH` directory and put a filled-in `.env` there (copy from `.env.example`, including `TUNNEL_TOKEN`). The deploy job clones the repo into a temp dir on the VPS, copies the committed `docker-compose.yml` into `DEPLOY_PATH` on every deploy (so port/service changes reach the server), then pulls the image and starts the stack. An existing `.env` is never overwritten; if it is missing, the deploy fails with an explicit message.

### Cloudflare Tunnel

Create a remotely-managed tunnel in Cloudflare Zero Trust → Networks → Tunnels. Copy its token into `TUNNEL_TOKEN`, then add public hostnames that route to `http://payload:3000` (the Docker service name): `sr12.mhmtaufiq.my.id` for the SR12 landing page and `store.mhmtaufiq.my.id` for the rest of the app (`/`, `/api`, and every other route). Set `SR12_SITE_URL` to the SR12 hostname. For `sr12.mhmtaufiq.my.id`, the app's root route renders the same SR12 page as `/sr12`. Do not add a tunnel `path` or an edge URL rewrite for `/`: those only change matching/SSR and leave the browser URL at `/`, which causes a hydration mismatch and a visible flash on reload. The tunnel is the only public entrypoint over the internet. Requests to `/admin` and `/admin/*` that arrive through the tunnel are rejected with a 404 by `server/admin-guard.ts` (detected from Cloudflare's `CF-Connecting-IP`/`CF-Ray` headers and the `SR12_SITE_URL` hostname), so the admin UI is only reachable over Tailscale or localhost. For private admin access, the compose file also binds host port `8080` to the app's container port `3000` on all interfaces so it is reachable over Tailscale (`http://<tailscale-ip>:8080`). If the host has a public IP, restrict `8080` to the Tailscale subnet (`100.64.0.0/10`) in the host firewall — the container bind itself does not filter sources.

Consider protecting `/api/mastra/*` with a Cloudflare Access application — it exposes the agent API and is not authenticated by the app itself. Payload's REST API under `/api/*` stays reachable through the tunnel but still requires auth.

## Questions

If you have any issues or questions, reach out to us on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).
