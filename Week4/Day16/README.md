# Day 16 — React Router

A small, responsive storefront used to practice client-side routing with React, Vite, JavaScript, and React Router DOM. It includes Home, About, Products, Product Details, Contact, a not-found page, and a simple protected-route demonstration.

## Requirements

- Node.js and npm

## Install and run

From this `Day16` folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build, run `npm run build`; to preview that build, run `npm run preview`.

## Routing concepts in this project

- `BrowserRouter` in `src/main.jsx` enables browser-history based routing for the app.
- `Routes` and `Route` in `src/App.jsx` match a URL path to a page component.
- `Link` changes pages without a full browser reload. It is used for calls to action, product cards, and the brand mark.
- `NavLink` in `src/components/Navbar.jsx` also provides an `isActive` value so the current navigation item can be styled.
- `/products/:productId` is a dynamic route. `ProductDetails.jsx` reads `productId` with `useParams()` and finds the matching item in `src/data/products.js`.
- `ProtectedRoute.jsx` demonstrates a route guard. It renders its children when the example `isSignedIn` value is true and otherwise redirects with `Navigate`. This is a learning example; a real app would get the sign-in state from authentication.
- The `*` route provides a not-found page for unknown URLs.

## Project structure

```text
Day16/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   └── ProtectedRoute.jsx
    ├── data/
    │   └── products.js
    ├── assets/
    │   └── products/
    │       ├── clay-mug.webp
    │       ├── field-notes.webp
    │       ├── shop-collection.webp
    │       └── weekender-tote.webp
    ├── pages/
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── Home.jsx
    │   ├── NotFound.jsx
    │   ├── ProductDetails.jsx
    │   └── Products.jsx
    └── styles/
        └── global.css
```

## What to practice

1. Follow how `main.jsx` wraps the app in `BrowserRouter`.
2. Add a route in `App.jsx` and make a page component for it.
3. Click product cards and notice that each URL contains a different product ID.
4. Change `isSignedIn` in `ProtectedRoute.jsx` to `false` to see the redirect behavior.
5. Add a product to `products.js` and see how it appears in both the listing and details route.

## Photo credits

The small WebP product photos are from Unsplash and are used under the Unsplash License:

- [Notebook photo by mimi lalaa](https://unsplash.com/photos/white-pen-on-white-notebook-9QtYDvBEgqQ)
- [Ceramic mug photo by Katja Vogt](https://unsplash.com/photos/two-white-ceramic-mug-CipURjPCXOo)
- [Tote photo by JIN Qin](https://unsplash.com/photos/a-canvas-tote-bag-hangs-on-a-pole-WR4Ev2iSMt4)
- [Desk collection photo by Marissa Grootes](https://unsplash.com/photos/flat-lay-photography-of-cup-rings-and-notebook-oxEtH6wP2GM)
