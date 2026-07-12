# Results Summary Component

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-22C55E)

A polished, responsive implementation of the [Frontend Mentor Results Summary Component challenge](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). The interface transforms local JSON data into a clear score overview while staying faithful to the supplied desktop and mobile designs.

![Project preview](./screenshot.png)

## Live links

- **Live site:** [View the deployed component](https://meligavincent.github.io/results-summary-component-main/)
- **Repository:** [Browse the source code](https://github.com/meligavincent/results-summary-component-main)

## Highlights

- Responsive mobile-first layout with a seamless desktop card composition
- Score categories rendered dynamically from the local `data.json` file
- Official challenge icons and locally hosted Hanken Grotesk variable font
- Semantic landmarks, labelled score details, decorative image handling, and visible keyboard focus
- Hover and active feedback for the primary action
- Reduced-motion support for users who request it
- Deployment-safe asset paths for the GitHub Pages subdirectory
- ESLint, Prettier, production builds, and dependency auditing built into the workflow

## Built with

- [React 18](https://react.dev/) for the component architecture
- [Vite 6](https://vite.dev/) for local development and optimized builds
- [Tailwind CSS 3](https://tailwindcss.com/) for the responsive design system
- Semantic HTML5 and accessible ARIA descriptions
- Local JSON and SVG assets supplied with the challenge

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

```bash
git clone https://github.com/meligavincent/results-summary-component-main.git
cd results-summary-component-main
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To validate the production bundle locally:

```bash
npm run build
npm run preview
```

## Available scripts

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the Vite development server        |
| `npm run build`        | Generate the optimized production bundle |
| `npm run preview`      | Serve the production bundle locally      |
| `npm run deploy`       | Build and publish the site to Pages      |
| `npm run lint`         | Run ESLint with zero warnings allowed    |
| `npm run format`       | Format the project with Prettier         |
| `npm run format:check` | Verify formatting without changing files |

## Project structure

```text
.
├── assets/               # Local fonts, icons, and favicon
├── design/               # Frontend Mentor reference designs
├── src/
│   ├── App.jsx           # Result and summary UI components
│   ├── main.jsx          # React entry point
│   └── styles.css        # Tailwind layers, font, and global safeguards
├── data.json             # Category scores rendered by React
├── tailwind.config.js    # Challenge colors and design tokens
└── vite.config.js        # React integration and Pages base path
```

## Implementation notes

The category list is driven by the challenge data rather than repeated markup. A small category map connects every record to its visual theme and imported SVG, keeping the content layer separate from presentation. Tailwind's theme extension stores the supplied color palette and card shadow as reusable design tokens.

The Vite base path and imported assets make the production bundle work under the repository subdirectory used by GitHub Pages. No CI workflow or generated build output is committed to `main`; the deploy command publishes `dist` to the dedicated `gh-pages` branch.

## Quality checks

Before release, the project is verified with:

```bash
npm run format:check
npm run lint
npm run build
npm audit
```

The layout is also visually checked at desktop and mobile breakpoints against the supplied references.

## What I learned

This build reinforced how a compact component still benefits from a real design system: named tokens make the intent of gradients and score states easier to understand, and JSON-driven rendering removes duplication without overengineering the UI. It also highlighted why asset URLs must account for the hosting base path when a Vite app is deployed below a domain root.

## Author

- GitHub: [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor: [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)

## Acknowledgements

Challenge, designs, and starter assets provided by [Frontend Mentor](https://www.frontendmentor.io/).
