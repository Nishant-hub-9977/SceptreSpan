---
name: SceptreSpan Guest Mode
description: How guest mode works — cookie, API middleware, and frontend context. Needed for any future auth or session changes.
---

## Guest Mode Architecture

### Cookie
- Name: `ss-guest-id`
- Value: a browser-generated UUID v4 (`crypto.randomUUID()`)
- Stored in `localStorage` key `ss_guest_uuid` to reuse across refreshes
- Guest mode flag: `localStorage` key `ss_guest_mode`

### API: authMiddleware.ts
After normal OIDC session check, if no authenticated user is found, checks for `ss-guest-id` cookie matching UUID v4 regex. If valid, sets:
```
req.user = { id: `guest-${guestId}`, email: null, firstName: 'Guest', lastName: 'Operator', profileImageUrl: null }
```
This makes `req.isAuthenticated()` return true, so all API routes work normally for guests.

### API: parseCommand.ts
Identity article detects `userId.startsWith('guest-')` and uses "Guest operator session" wording instead of "Replit OIDC" wording.

### Frontend: guest-mode.tsx
`GuestProvider` + `useGuestMode()` hook. `enterGuestMode()` generates UUID, sets cookie + localStorage. `exitGuestMode()` clears both.

### Frontend: App.tsx
`isAuthenticated || isGuest` condition — either path renders the dashboard.

### Frontend: home.tsx
- Amber banner strip below masthead when `isGuest` is true
- Operator capsule shows amber "G" avatar + "Guest Operator"
- Logout button calls `exitGuestMode` instead of `logout` for guests

**Why:** Allows demos, testing, and exploration without Replit login, while enforcing full governance on guest commands just like authenticated users.

**How to apply:** If modifying auth flow, guest cookie check must remain AFTER the OIDC check so authenticated sessions always take precedence. Do not remove the UUID regex validation — it prevents cookie injection.
