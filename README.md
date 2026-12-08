# Nylene Health & Safety

Plant health and safety reporting with **Firebase Authentication** (email/password).

## Roles

- **Operator** — any signed-in Firebase user whose email is not `ADMIN_EMAIL`. Sees only **New Entry**.
- **Admin** — the Firebase user whose email matches the `ADMIN_EMAIL` secret. Sees **New Entry** and **Reports**, and can mark reports **Resolved?**.

## Local development

```bash
npm install
cp .env.example .env.local
# edit .env.local with your Firebase web config values
npm run dev
```

Open **http://localhost:3000** (not firebase.json). The login screen shows which Firebase `projectId` is linked.

**Important:** Firebase keys go in `.env.local`, **not** `firebase.json`.  
`firebase.json` is only for Firebase CLI (hosting/rules). This Next.js app never reads it.

## Firebase setup

1. Enable **Authentication → Sign-in method → Email/Password**.
2. Create two users under **Authentication → Users** (operator + admin) with the passwords you chose.
3. Set app secrets: `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`, `ADMIN_EMAIL` (exact admin user email).
4. Deploy `firestore.rules` and `storage.rules`.
5. In Firestore, create document `config/settings` with field `adminEmails` as an array containing the same address as `ADMIN_EMAIL` (example: `["admin@your-domain.com"]`).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
