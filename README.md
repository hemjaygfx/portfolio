# hemjaygfx — Portfolio

Personal portfolio built with Next.js showcasing skills, projects, and contact information.

## Features

- **File-based routing** — Home, About, Projects, Contact pages
- **Server-Side Rendering** — `getServerSideProps` on the Home page
- **next/image** — optimised image loading with lazy loading
- **CSS Modules** — scoped styles per component, no class conflicts
- **Sticky Navbar** — active link highlighting via `useRouter`
- **TypeScript (TSX)** — typed pages and reusable typed components

## Tech Stack

- Next.js
- React
- TypeScript
- CSS Modules
- ESLint

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `src/pages/index.tsx` | Hero, SSR demo, skills |
| `/about` | `src/pages/about.tsx` | Bio, timeline |
| `/projects` | `src/pages/projects.tsx` | Project cards grid |
| `/contact` | `src/pages/contact.tsx` | Contact form |

## Folder Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ProjectCard.tsx
│   ├── pages/
│   │   ├── _app.tsx
│   │   ├── index.tsx
│   │   ├── about.tsx
│   │   ├── projects.tsx
│   │   └── contact.tsx
│   └── styles/
│       ├── globals.css
│       ├── Navbar.module.css
│       ├── Home.module.css
│       ├── About.module.css
│       ├── Projects.module.css
│       ├── ProjectCard.module.css
│       └── Contact.module.css
├── next.config.ts
├── package.json
└── .gitignore
```

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

- `npm run dev` starts the development server.
- `npm run lint` runs lint checks.
- `npm run build` creates an optimized production build.
- `npm run start` serves the production build.

## Deploy

Deploy instantly on [Vercel](https://vercel.com) — connect your GitHub repo and it deploys automatically.