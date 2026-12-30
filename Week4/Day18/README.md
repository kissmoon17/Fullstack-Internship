# Day 18 — Context API and Login State

A React and Vite exercise for sharing login state with Context API. The demo lets you sign in and out, and shows how separate components can read the same authentication state without passing it through props.

## Run the project

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

## Topics

- Context API and a provider that stores the current user
- Authentication state: signed in and signed out
- Prop drilling and reading shared state where it is needed
- Basic state management with `useState`, `useContext`, and a custom `useAuth` hook

## Assignment

Create login state using Context API. In this demo, submit a name and email to sign in. The dashboard and nested status panel read the user directly from context. Signing out clears the shared state and returns to the login form.

This is a frontend learning demo. It does not connect to a server or authenticate credentials.

## Project structure

```text
src/
├── App.jsx
├── main.jsx
├── components/
│   ├── AuthStatus.jsx
│   ├── Dashboard.jsx
│   └── LoginForm.jsx
└── context/
    └── AuthContext.jsx
```
