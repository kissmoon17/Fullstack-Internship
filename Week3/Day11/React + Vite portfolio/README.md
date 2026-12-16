# Day 11: Getting Started with React + Vite

Today, I started learning React with Vite by building and redesigning my personal portfolio website. I’m a BCA student currently doing a full stack development internship, and this project helped me practice creating a responsive homepage using JSX and reusable components.

## What I learned

- **React and JSX:** How to write UI using JSX and render components in a React application.
- **Vite:** How to set up and run a React development project using Vite.
- **Project structure:** How files such as `main.jsx`, `App.jsx`, `App.css`, and `index.css` work together.
- **Components:** How to divide a page into smaller sections, including the navbar, hero, about, skills, projects, journey, contact, and footer.
- **Props and data:** How to keep portfolio information in a separate data file and use it in components.
- **State and events:** How to use `useState` for the mobile navigation and category filters, and respond to button clicks.
- **Styling and responsiveness:** How to use CSS, media queries, spacing, and typography to create a layout that works across screen sizes.
- **Accessibility:** How focus styles, readable contrast, and attributes such as `aria-label` and `aria-pressed` can make the interface easier to use.
- **Production builds:** How to run a build to check that the project compiles successfully.

## Project structure

```text
src/
├── components/          # Reusable page sections
├── data/
│   └── portfolioData.js # Profile, skills, projects, and journey data
├── App.jsx              # Main application component
├── App.css              # Component styles
├── index.css            # Global styles
└── main.jsx             # React entry point
```

## Commands I used

```bash
npm install     # Install project dependencies
npm run dev     # Start the Vite development server
npm run build   # Create a production build
```

> If `vite` is not recognized, run `npm install` in the project folder first, then try `npm run dev` again.

## Next steps

- Add my real projects, descriptions, and links.
- Update my contact details in `src/data/portfolioData.js`.
- Keep practicing React components, state, and responsive design.

**Day 11 complete:** A step forward in my React and full stack development journey.
