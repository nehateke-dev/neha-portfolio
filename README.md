# Neha — Developer Portfolio

A modern, dark-themed personal portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool & dev server
- **Tailwind CSS v4** — styling
- **Framer Motion** — animations
- **Lucide React** — icons

## Run Locally

You need [Node.js](https://nodejs.org/) 18 or newer installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build      # outputs to ./dist
npm run preview    # preview the production build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   └── Footer.tsx
├── sections/
│   ├── Hero.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Customizing

- **Theme colors** — edit the CSS variables in `src/index.css` (`:root` and `.dark` blocks).
- **Projects** — edit the `projects` array in `src/sections/Projects.tsx`.
- **Skills** — edit the `skills` array in `src/sections/Skills.tsx`.
- **Contact links** — edit the `href` values in `src/sections/Contact.tsx`.
