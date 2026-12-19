# Blog Platform Frontend

A modern blog frontend built with React, TypeScript, and Vite.

## Tech Stack

- React 19 — UI library
- TypeScript — Type safety
- Vite — Build tool
- React Router 7 — Routing
- Axios — HTTP client
- React Markdown — Markdown rendering

## Features

- Public article listing and reading
- Markdown rendering with live editor preview
- Admin dashboard for post management
- Token-based authentication
- Protected routes
- GDPR-compliant cookie consent banner
- Responsive design (navy / gray / sky palette)
- Privacy policy page

## Requirements

- Node.js 20+
- npm 10+

## Installation

1. Install dependencies:
   `npm install`

2. Copy environment file:
   `cp .env.example .env`

3. Set `VITE_API_URL` in `.env` (see below)

4. Start the dev server:
   `npm run dev`

App available at `http://localhost:5173`.

## Environment Variables

`VITE_API_URL=http://127.0.0.1:8000/api`

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Run linter

## Project Structure

```
src/
├── components/    Reusable UI components
├── context/       React context (auth)
├── pages/         Route-level pages
│   └── admin/     Protected admin pages
├── services/      API clients
└── types/         TypeScript interfaces
```

## License

MIT