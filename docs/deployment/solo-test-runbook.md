# Solo test runbook

Use this runbook to validate the solo-oriented fork in an isolated local test environment.

## Goal

Run the stack without touching an existing production OpenClaw setup.

## Preconditions

- use branch `feat/solo-onboarding-preset` or newer
- keep the existing OpenClaw installation unchanged
- use `.env.solo-test` instead of `.env`

## Recommended commands

```bash
cp .env.solo-test .env

docker compose -f compose.yml --env-file .env up -d --build
```

## Runtime note

For `MISSION_CONTROL_PROFILE=solo` to take effect in a compose-based boot, the compose environment must pass that variable into backend and worker services.

## Validation checklist

### Backend

```bash
curl -s http://127.0.0.1:8100/healthz
curl -s http://127.0.0.1:8100/readyz
```

Expected:
- `ok: true`
- `profile: "solo"`

### Frontend

Open:
- `http://127.0.0.1:3300`

Validate:
- landing is solo/operator-first
- dashboard and boards are primary entrypoints
- enterprise-first language is reduced

### Sidebar

After login in local-auth mode, validate:
- dashboard visible
- activity visible
- boards visible
- approvals visible
- gateways visible
- agents visible
- organization hidden in solo profile
- board groups hidden in solo profile
- skills/custom fields de-emphasized or hidden in solo profile

### Board creation

Validate:
- board groups labeled as advanced
- lean helper copy appears
- CTA reflects lean board creation

### Profile onboarding

Validate:
- solo operator wording appears
- onboarding feels like control-plane entry, not product tour

## Stop

```bash
docker compose -f compose.yml --env-file .env down
```

Do **not** use `down -v` unless you explicitly want to delete the isolated test database.
