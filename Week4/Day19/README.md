# Day 19 — Frontend Testing

A React + Vite practice app for frontend testing basics with Vitest and React Testing Library. It contains a small button, a login form, and a todo list.

## Run the project

```bash
npm install
npm run dev
```

## Run tests

```bash
npm test
```

Run the suite once without watch mode:

```bash
npm run test:run
```

## Topics and assignment

The guide covers frontend testing basics and the React Testing Library concept. The tests exercise a button, login form, and todo component:

- Button: clicking invokes its action.
- Login form: required fields, submitted account data, and a visible success message.
- Todo component: adding, completing, and removing an item.

Tests query accessible roles and labels, then use `userEvent` for realistic interactions. They do not depend on an external API.
