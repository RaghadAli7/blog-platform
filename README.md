# Blog Platform

A full-stack blog platform built with **React + TypeScript** (frontend) and **Laravel 13 + Sanctum** (backend).

## Architecture

```
blog-platform/
├── blog-api/        Laravel 13 REST API + Sanctum auth
└── blog-frontend/   React 19 + TypeScript + Vite
```

## Features

- **Authentication** — Token-based (Sanctum)
- **Posts** — Full CRUD with Markdown support
- **Categories** — Manage post categories
- **Comments** — Reader comments with admin moderation
- **Admin dashboard** — Posts & comments management
- **GDPR-compliant** — Cookie consent + privacy policy page
- **SEO** — Dynamic page titles and meta descriptions
- **Responsive** — Navy / gray / sky design palette

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, React Router 7, Axios, React Markdown, react-helmet-async |
| Backend | Laravel 13, Laravel Sanctum, PHP 8.2+, MySQL |
| Tools | Git, npm, Composer |

## Quick Start

### 1. Backend (`blog-api/`)

```bash
cd blog-api
composer install
cp .env.example .env
php artisan key:generate
# Configure DB credentials in .env
php artisan migrate --seed
php artisan serve
```

API runs at `http://127.0.0.1:8000/api`.

### 2. Frontend (`blog-frontend/`)

```bash
cd blog-frontend
npm install
cp .env.example .env
# Set VITE_API_URL in .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | password |
| Author | john@example.com | password |
## Screenshots

### Home
<img src="https://raw.githubusercontent.com/RaghadAli7/blog-platform/main/screenshots/home.png" alt="Home" width="800" />

### Post Detail with Comments
<img src="https://raw.githubusercontent.com/RaghadAli7/blog-platform/main/screenshots/post-detail.png" alt="Post Detail" width="800" />

### Admin Dashboard
<img src="https://raw.githubusercontent.com/RaghadAli7/blog-platform/main/screenshots/dashboard.png" alt="Dashboard" width="800" />

### Comments Management
<img src="https://raw.githubusercontent.com/RaghadAli7/blog-platform/main/screenshots/comments.png" alt="Comments" width="800" />

### Post Detail (2)
<img src="https://raw.githubusercontent.com/RaghadAli7/blog-platform/main/screenshots/post-detail2.png" alt="Post Detail 2" width="800" />
## Documentation

- Backend README: [`blog-api/README.md`](blog-api/README.md)
- Frontend README: [`blog-frontend/README.md`](blog-frontend/README.md)

## License

MIT