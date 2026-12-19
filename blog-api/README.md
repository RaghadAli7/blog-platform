# Blog Platform API

A RESTful API backend for a modern blog platform, built with Laravel 13 and Laravel Sanctum.

## Tech Stack

- Laravel 13 — PHP framework
- Laravel Sanctum — API token authentication
- MySQL — Database
- PHP 8.2+

## Features

- Token-based authentication (register, login, logout)
- Role-based access (admin / author)
- Full CRUD for posts and categories
- Comment moderation (pending / approved / spam)
- Markdown content support
- Input validation via Form Requests
- Authorization via Policies
- CORS configured for SPA frontend
- GDPR-aware (no tracking, minimal data collection)

## Requirements

- PHP 8.2+
- Composer 2.x
- MySQL 8 (or SQLite)

## Installation

1. Install dependencies:
   `composer install`

2. Copy environment file:
   `cp .env.example .env`

3. Generate application key:
   `php artisan key:generate`

4. Configure database credentials in `.env`

5. Run migrations and seeders:
   `php artisan migrate --seed`

6. Start the server:
   `php artisan serve`

API available at `http://127.0.0.1:8000/api`.

## API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and receive token |
| GET | /api/posts | List published posts |
| GET | /api/posts/{slug} | Get a single post |
| GET | /api/categories | List categories |
| GET | /api/posts/{post}/comments | List approved comments |

### Protected (Bearer Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/logout | Revoke current token |
| GET | /api/auth/me | Get current user |
| POST | /api/posts | Create a post |
| PUT | /api/posts/{id} | Update a post |
| DELETE | /api/posts/{id} | Delete a post |
| POST | /api/posts/{post}/comments | Add a comment |
| DELETE | /api/comments/{comment} | Delete a comment |
| POST/PUT/DELETE | /api/categories | Manage categories |

## Demo Credentials

- Admin: `admin@example.com` / `password`
- Author: `john@example.com` / `password`

## Testing

`php artisan test`

## License

MIT