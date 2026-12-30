# Day 18 — React Testing

A React and Vite user directory used to practice component, interaction, and custom hook testing with Vitest and React Testing Library.

## Run the project

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

## Run the tests

Run tests in watch mode while developing:

```bash
npm test
```

Run the full suite once:

```bash
npm run test:run
```

## What the tests cover

- `UserCard.test.jsx` checks rendered profile details, email and website links, and initials when there is no photo.
- `ThemeContext.test.jsx` checks shared theme state, user interaction, and the disabled refresh state.
- `useFetch.test.jsx` mocks the browser `fetch` API to check successful loading, refetching, and HTTP errors without relying on a live service.
- `src/test/setup.js` loads the DOM matchers and cleans up rendered components after each test.

## Project structure

```text
src/
├── components/
│   ├── UserCard.jsx
│   ├── UserCard.test.jsx
│   ├── UserList.jsx
│   └── Header.jsx
├── context/
│   ├── ThemeContext.jsx
│   └── ThemeContext.test.jsx
├── hooks/
│   ├── useFetch.js
│   └── useFetch.test.jsx
├── pages/
│   └── UserDirectory.jsx
└── test/
    └── setup.js
```

## Testing concepts

Tests query the page by accessible roles and visible text, then check what a user can see or do. `userEvent` exercises the theme button. The hook tests replace `fetch` with predictable responses, so success and error states can be checked without network access.
