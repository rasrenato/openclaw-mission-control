# Solo mode plan

This document defines the intended lean profile for a single operator running Mission Control for personal or small-operation OpenClaw governance.

## Goal

Reduce adoption friction and operational overhead while preserving the highest-value controls.

## Keep in the lean profile

- local authentication
- activity visibility
- approvals for sensitive actions
- agent inspection
- gateway inspection
- health and operational diagnostics

## De-emphasize in the lean profile

- multi-organization workflows
- complex board-group hierarchies
- team-scale user management
- enterprise-first onboarding language

## Phase 1 changes

### Documentation

- add a clear solo-operator deployment path
- explain coexistence with an existing OpenClaw instance
- warn against blind installer use on production hosts
- promote local auth as the default path for self-hosted solo use

### Product positioning

- describe the lean profile as the recommended first-use mode for solo operators
- separate early operational value from later team-scale expansion

### Implementation follow-up

Future implementation work may include:
- explicit `solo` defaults in onboarding
- reduced UI emphasis on org/team complexity
- setup presets for single-board or single-operator use
- safer first-run defaults for local-only access

## Non-goal

This plan does not remove team-scale capabilities from the codebase.
It defines a narrower default operating posture for users who do not need the full surface area on day one.
