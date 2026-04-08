# Solo mode code map

This document maps the lowest-risk, highest-ROI places to introduce a lean solo-operator profile.

## Strategy

Introduce solo mode in this order:
1. runtime profile configuration
2. frontend capability awareness
3. navigation and presentation simplification
4. onboarding and defaults refinement
5. deeper product behavior changes only if still needed

## Best first targets

### Backend configuration
- `backend/app/core/config.py`

Add a profile-style runtime flag such as:
- `MISSION_CONTROL_PROFILE=solo|team|full`

This is preferable to a bare boolean because it keeps room for future presets.

### Backend runtime metadata
- `backend/app/main.py`

Expose the active runtime profile to the frontend through a lightweight metadata or capabilities response.

### Frontend navigation
- `frontend/src/components/organisms/DashboardSidebar.tsx`

This is the best first UI target.
In a `solo` profile, keep emphasis on:
- dashboard
- activity
- boards
- approvals
- gateways
- agents

De-emphasize or hide:
- organization
- board groups
- skills marketplace and packs
- custom fields

### Frontend home and positioning
- `frontend/src/app/page.tsx`
- `frontend/src/app/layout.tsx`

Adjust entrypoint messaging only after profile plumbing exists.

## Areas to avoid refactoring first

### Organizations
- `backend/app/api/organizations.py`
- `frontend/src/app/organization/page.tsx`

This is a large enterprise-oriented surface. Do not remove it in phase 1. Hide or de-emphasize it first.

### Board groups
- `backend/app/api/board_groups.py`
- `frontend/src/app/board-groups/*`

Useful, but not phase-1 critical for solo use.

### Board onboarding
- `backend/app/api/board_onboarding.py`

Keep it intact first. Add a solo preset later rather than rewriting early.

## High-value surfaces for solo mode

### Dashboard
- `frontend/src/app/dashboard/page.tsx`

Promote this as the operational cockpit.

### Activity
- `backend/app/api/activity.py`
- `frontend/src/app/activity/page.tsx`

Treat this as a core solo-mode surface.

### Approvals
- `backend/app/api/approvals.py`
- `frontend/src/app/approvals/page.tsx`

Treat this as a core solo-mode safety surface.

### Gateways and agents
- `backend/app/api/gateways.py`
- `backend/app/api/agents.py`
- `frontend/src/app/gateways/*`
- `frontend/src/app/agents/*`

Keep these prominent in the solo profile.

## Recommended implementation sequence

### PR 1
- add `MISSION_CONTROL_PROFILE`
- expose runtime profile to frontend
- create profile/capability helper
- status: implemented in `feat/solo-profile-nav`

### PR 2
- simplify sidebar for `solo`
- reduce enterprise-first navigation weight
- status: implemented in `feat/solo-profile-nav`

### PR 3
- refine home and onboarding for solo use

### PR 4
- move organization and board-group flows into advanced areas if needed

## Non-goal for phase 1

Do not remove tenancy, organizations, or group modeling from the database or API surface yet.
Phase 1 should reduce cognitive load and setup friction, not redesign the entire domain model.
