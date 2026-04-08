# Solo onboarding notes

This note captures the intended next step after solo profile plumbing and navigation simplification.

## Goal

Make first-run experience feel appropriate for a single operator using Mission Control as a lean control plane.

## Phase 1 adjustments completed

- landing copy is less enterprise- and trial-oriented
- primary entrypoints now favor dashboard and boards
- messaging emphasizes approvals, boards, agents, gateways, and visibility

## Recommended next implementation step

Introduce a lightweight solo onboarding preset rather than rewriting the full onboarding system.

## Solo onboarding preset should favor

- operator-first language
- local auth assumptions
- existing OpenClaw coexistence
- dashboard and board visibility first
- fewer organizational concepts in the first-run path

## Avoid in the first solo onboarding pass

- deep tenancy changes
- removing organization concepts from the backend
- replacing the existing onboarding workflow entirely

## Candidate follow-up areas

- `backend/app/api/board_onboarding.py`
- onboarding UI flows under `frontend/src/app/`
- first-run CTAs and helper copy
