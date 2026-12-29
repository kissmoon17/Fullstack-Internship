# Day 17 � User Directory

A beginner-friendly React and Vite project that displays people from a public API. It practices `useEffect`, `useContext`, custom hooks, and common API request states using separate files and components.

## Run the project

Requirements: Node.js and npm.

From this `Day17` folder, install the dependencies and start Vite:

```bash
npm install
npm run dev
```

Open the local URL Vite prints. To create a production build, run `npm run build`. To view the built version locally, run `npm run preview`.

## Project structure

```text
Day17/
+-- index.html
+-- package.json
+-- README.md
+-- vite.config.js
+-- src/
    +-- App.jsx
    +-- main.jsx
    +-- components/
    �   +-- Header.jsx
    �   +-- UserCard.jsx
    �   +-- UserList.jsx
    +-- context/
    �   +-- ThemeContext.jsx
    +-- hooks/
    �   +-- useFetch.js
    +-- pages/
    �   +-- UserDirectory.jsx
    +-- styles/
        +-- global.css
```

## React topics in this project

### `useEffect`

`useEffect` runs the request after `useFetch` is rendered. Its dependency list contains the URL and a request counter. On the first render the request counter is zero, so the user list loads when the page mounts. Pressing **Refresh users** increments that counter and makes the effect run again. The effect creates an `AbortController` and aborts the request during cleanup, such as when the component unmounts.

### Custom hook: `useFetch`

`src/hooks/useFetch.js` packages the fetching work into a reusable hook. It accepts a URL and returns `data`, `loading`, `error`, and `refetch`. The hook starts in a loading state, clears an old error, fetches JSON, checks `response.ok`, and updates the data. If a request fails it saves a readable error message. The same hook could be used by another page by passing a different URL.

### `useContext`

`ThemeContext.jsx` creates a context and wraps the app in `ThemeProvider`. The provider stores the current theme and a function to switch it. `Header` calls the `useTheme` helper, which uses React's `useContext` to read those shared values. The theme is applied as a `data-theme` attribute, and CSS variables change the colors. This lets the header update the app setting without passing theme props through every component.

### API fetching patterns

The app requests `https://jsonplaceholder.typicode.com/users` with the browser's built-in `fetch`. It checks the HTTP response before parsing JSON and handles loading, success, and error states. An abort signal prevents a stale request from updating state after cleanup. The refresh button repeats the same request. User data appears in cards with a stable `user.id` React key.

## Follow the data flow

1. `main.jsx` renders `App` inside `ThemeProvider`.
2. `App.jsx` displays the `UserDirectory` page.
3. `UserDirectory.jsx` calls `useFetch` with the users endpoint and chooses the loading, error, or success view.
4. On success, `UserList` creates a `UserCard` for each user.
5. `Header` reads and toggles the shared theme using context, and its refresh button calls `refetch` from the hook.
