# Todo List API

A REST API for user registration, authentication, and managing personal todo items. A solution for **Beginner Backend Project #9 (Todo List API)** from [roadmap.sh](https://roadmap.sh/projects/todo-list-api).

## About

The API stores users and todos in PostgreSQL. Users authenticate with a JSON Web Token (JWT); todo endpoints require a valid token and only access records belonging to the authenticated user. The todo list endpoint also supports page-based pagination.

## Screenshot

No screenshot is included: this is an API-only project with no browser-based interface, and Chromium is unavailable in the environment.

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Register a user and return a JWT |
| `POST` | `/auth/login` | Authenticate and return a JWT |
| `POST` | `/todos` | Create a todo |
| `GET` | `/todos?page=1&limit=10` | List the authenticated user's todos with pagination |
| `GET` | `/todos/:id` | Get one of the authenticated user's todos |
| `PUT` | `/todos/:id` | Update one of the authenticated user's todos |
| `DELETE` | `/todos/:id` | Delete one of the authenticated user's todos |

Todo endpoints require the token in the `Authorization: Bearer <token>` header. The `page` and `limit` query parameters must be positive integers, and `limit` cannot exceed 100.

## Tech Stack

- **Node.js** — JavaScript runtime and ES modules
- **Express 5** — HTTP server and API routing
- **PostgreSQL** — persistent storage for users and todos
- **pg** — PostgreSQL connection pool and parameterized queries
- **bcrypt** — password hashing and verification
- **jsonwebtoken** — signing and verifying authentication tokens
- **dotenv** — loading database and JWT configuration from `.env`

## What I Learned

- How to authorize API requests by verifying JWTs.
- How to hash passwords with bcrypt instead of storing them as plain text.
- How to issue and use JWTs for authenticated requests.
- How to perform database CRUD operations through API endpoints.
- How to scope database queries to the authenticated user and paginate results.

## How to Run

Create a `.env` file in the project root:

```text
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=replace-with-a-long-random-secret
```

Create the database and initialize its tables:

```bash
psql "$DATABASE_URL" -f schema.sql
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The API listens at `http://localhost:3000`.

## Author

Abukiya - 2026
