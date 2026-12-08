# Nylene Health & Safety

Plant health and safety reporting for operators and admins.

## Roles

- **Operator** — signs in and only sees the **New Entry** form.
- **Admin** — signs in with the email set in `ADMIN_EMAIL` and sees **New Entry** plus **Reports**. Opening a report ID shows full details.

## Local development

```bash
npm install
npm run dev
```

Without Firebase secrets, the app runs in **sample data** mode:

| Role     | Email                 | Password     |
|----------|-----------------------|--------------|
| Operator | operator@nylene.demo  | operator123  |
| Admin    | admin@nylene.demo     | admin123     |

## Firebase setup

1. Create a Firebase project with **Authentication** (Email/Password), **Firestore**, and **Storage**.
2. Create two users in Authentication (operator + admin).
3. Set these app secrets (or local env vars for `next start` / hosting):

   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_STORAGE_BUCKET`
   - `FIREBASE_MESSAGING_SENDER_ID`
   - `FIREBASE_APP_ID`
   - `ADMIN_EMAIL` (exact admin account email)

4. Deploy `firestore.rules` and `storage.rules`, replacing the placeholder admin email with the same address as `ADMIN_EMAIL`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — ESLint
