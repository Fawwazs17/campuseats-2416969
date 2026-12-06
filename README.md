# CampusEats (2416969)

Live: https://campuseats-2416969.web.app

Firebase project ID: campuseats-2416969

Base: Route A, I continued from my own Week 4 code (all six Week 4 checks passed; my Week 1-4 code is at tag react-done).

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the six values from the Firebase console (gear icon, Settings, General, Your apps, Config). `.env.local` is git-ignored.
3. `npm run dev`

## Test and deploy (Week 8)

- `npm test` runs the Vitest tests in watch mode, `npm run test:run` runs them once.
- `npm run deploy` builds the app and deploys Firebase Hosting and `firestore.rules`. `firebase.json` rewrites every path to `index.html`, so links such as `/orders` load directly.

## Firebase (Weeks 5-7)

- Accounts: Firebase Authentication (email/password and Google).
- Data: Cloud Firestore, `vendors/{vendorId}` with a `menu` subcollection, `orders/{orderId}`, `users/{uid}` (profile and role), `recent/{uid}` (my personal feature, Recently viewed).
- Roles: every new account is a `student`. An admin approves vendor applications at `/admin`, which makes the owner a `vendor`.
- Security rules: `firestore.rules`, published with `firebase deploy --only firestore:rules`. No Cloud Storage: menu photos are links.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
