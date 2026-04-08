# Solo operator VPS deployment

This guide is the recommended entry point for a single operator running Mission Control alongside an existing OpenClaw installation on one VPS.

## Why this path exists

The full project supports teams, organizations, multiple boards, and broader governance workflows.
That is useful, but it can be too much for a solo operator who wants fast operational value with low blast radius.

This guide favors:
- existing OpenClaw installs
- local auth only
- minimal exposed surface
- manual, reviewable setup over installer magic
- gradual adoption

## Recommended first-use profile

Use Mission Control first as:
- activity visibility
- approval tracking
- agent and gateway inspection
- lightweight operations control plane

Do **not** start by treating it as a full organizational platform.

## Safety rules for first deployment

- Do not pipe the installer directly into `bash` on your main production VPS.
- Do not expose backend or frontend directly to the public internet before auth, token, and proxy settings are reviewed.
- Do not use placeholder secrets.
- Do not treat `docker compose down -v` as a routine stop command. It deletes the database volume.

## Deployment shape

Recommended initial stack:
- `db`
- `redis`
- `backend`
- `frontend`
- `webhook-worker`

Even if all services are available, the operational scope should stay narrow at first.

## Authentication mode

Use:
- `AUTH_MODE=local`

Do not introduce Clerk in phase 1.

Set:
- a long `LOCAL_AUTH_TOKEN`
- a browser-reachable `NEXT_PUBLIC_API_URL`
- a correct `BASE_URL`

## Network posture

Prefer this posture first:
- Postgres bound to `127.0.0.1`
- Redis bound to `127.0.0.1`
- backend only reachable through a controlled path
- frontend behind a reverse proxy if external access is needed

If you are still evaluating locally on the VPS, keep access restricted and avoid broad public exposure.

## Coexistence with existing OpenClaw

This repo should be introduced as an additional control plane, not as a replacement for your current OpenClaw installation.

Before rollout:
- verify current OpenClaw is healthy
- verify ports do not collide
- verify reverse proxy rules do not hijack existing OpenClaw routes
- verify token and approval expectations remain aligned with your current operational model

## Phase 1 success criteria

Phase 1 is successful when you can:
- open the UI reliably
- authenticate with local auth
- inspect health and activity safely
- confirm the system adds visibility without disrupting your current OpenClaw runtime

## What to postpone

Postpone these until after phase 1 is stable:
- broad public exposure
- multi-user onboarding
- Clerk auth
- complex org/group modeling
- aggressive webhook intake from many external systems
- custom operational automation on top of unvalidated workflows
