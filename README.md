# FashionBattle Backend (Firebase + Express)

Simple Node.js + Express backend that integrates with Firebase Authentication and Firestore. Provides endpoints for signup, login, and profile fetch. Also issues a server-side JWT for protecting routes.

## What's included

- /api/auth/signup  (POST) — create user (Firebase Auth + Firestore)
- /api/auth/login   (POST) — sign in via Firebase REST API, fetch profile
- /api/auth/profile (GET)  — protected route, requires `Authorization: Bearer <server-jwt>`

## Setup (PowerShell)

1. Copy `.env.example` to `.env` and set values. Preferred: download service account JSON and set `FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json`.

2. Install dependencies:

```powershell
npm install
```

3. Run in development (auto-restart):

```powershell
npm run dev
```

4. Endpoints

- Signup
POST /api/auth/signup
Body (JSON): { "email": "user@example.com", "password": "secret", "name": "Priyanshu" }

- Login
POST /api/auth/login
Body (JSON): { "email": "user@example.com", "password": "secret" }

- Profile
GET /api/auth/profile
Header: Authorization: Bearer <server-jwt-from-login-or-signup>

Notes:
- `FIREBASE_API_KEY` is required for the /login route because it uses the Firebase Identity Toolkit REST API to exchange email/password for an ID token.
- The server also issues a short-lived server JWT (7 days by default) for protecting routes. You can instead verify Firebase ID tokens using the Admin SDK if you prefer.

## Testing
Use Postman or Thunder Client to call the endpoints above. Create user via /signup, then /login, then call /profile with the `token` returned in the responses.

## Next steps
- Add input validation and better error handling
- Add logout/revoke tokens support
- Add unit tests
- Deploy to Render / Firebase Functions

