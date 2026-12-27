# Blogging Platform API

A REST API for creating, reading, updating, deleting, and filtering blog posts. A solution for **Beginner Backend Project #8 (Blogging Platform API)** from [roadmap.sh](https://roadmap.sh/projects/blogging-platform-api).

## About

The API exposes JSON endpoints for blog posts and stores them in a PostgreSQL database. It supports searching posts by a term that matches the title, content, or category.

This project is a backend API with no frontend UI, so no screenshot is included.

## Features

- Create a blog post
- Get all posts or search posts with `?term=<text>`
- Get one post by ID
- Update a post by ID
- Delete a post by ID
- PostgreSQL-backed data storage
- JSON request and response bodies
- Parameterized SQL queries
- Clear 400, 404, and 500 responses

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/posts` | Create a post |
| `GET` | `/api/posts` | Get all posts |
| `GET` | `/api/posts?term=javascript` | Search posts by title, content, or category |
| `GET` | `/api/posts/:id` | Get a post by ID |
| `PUT` | `/api/posts/:id` | Update a post |
| `DELETE` | `/api/posts/:id` | Delete a post |

Create a post:

```json
{
  "title": "My first post",
  "content": "Learning about APIs and databases",
  "category": "Backend",
  "tags": ["nodejs", "postgresql"]
}
```

## Tech Stack

- **Node.js** — ES Modules and the JavaScript runtime
- **Express 5** — HTTP server, middleware, and routing
- **PostgreSQL** — persistent database storage
- **pg** — PostgreSQL connection pool and parameterized queries
- **dotenv** — loading database configuration from `.env`

## What I Learned

- How to connect an API to a database.
- How to perform CRUD operations on a database through API endpoints.
- How to filter database results with a search term using SQL `ILIKE`.
- How to use parameterized SQL queries with `pg`.
- How to map database failures and missing records to HTTP error responses.

## How to Run

Create a `.env` file in the project root:

```text
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
PORT=3000
```

Create a `posts` table in PostgreSQL with the columns used by the API: `id`, `title`, `content`, `category`, and `tags`.

Install dependencies and start the server:

```bash
npm install
node src/server.js
```

The server runs at `http://localhost:3000`.

## Project Structure

```text
08-blogging-platform-api/
├── src/
│   ├── config/
│   │   └── env.js
│   ├── db/
│   │   └── pool.js
│   ├── routes/
│   │   └── postsRoutes.js
│   ├── services/
│   │   └── postservices.js
│   ├── app.js
│   └── server.js
├── package.json
└── README.md
```

## Author

Abukiya - 2026
