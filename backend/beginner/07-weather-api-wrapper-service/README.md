# Weather API Wrapper Service

An Express API that wraps the Visual Crossing Weather API and exposes a clean, simplified weather endpoint. A solution for **Beginner Backend Project #6 (Weather API Wrapper Service)** from [roadmap.sh](https://roadmap.sh/projects/weather-api-wrapper-service).

## About

Instead of letting clients talk to a third-party weather provider directly, this service sits in front of it, hides the API key, normalizes the response, caches results, and handles upstream failures gracefully.

There is no frontend UI for this project, so no screenshot is included.

## Features

- **Single endpoint** — `GET /api/weather?city=<name>` returns weather for a city.
- **Wrapped third-party API** — calls the Visual Crossing timeline API and reshapes the response into a small, predictable JSON object.
- **Hidden API key** — the provider key lives in `.env` and never reaches the client.
- **Response caching** — results are cached in memory per city for 10 minutes to avoid unnecessary upstream requests.
- **Rate limiting** — each IP is limited to 100 requests per 15 minutes with `express-rate-limit`.
- **Request logging** — logs each request and how long it took to complete.
- **Clear error handling** — maps upstream errors (400, 401, 404, 429) to sensible API responses.

## API

```http
GET /api/weather?city=London
```

Example response:

```json
{
  "city": "London, England, United Kingdom",
  "temperature": 12.5,
  "conditions": "Partially cloudy"
}
```

## Tech Stack

- **Node.js** — ES Modules and the built-in `fetch` API
- **Express 5** — routing, middleware and JSON responses
- **dotenv** — loading environment variables from `.env`
- **express-rate-limit** — basic per-IP rate limiting

## What I Learned

I learned many things about working with APIs:

- **Using a third-party API** — reading its docs, building request URLs, sending query parameters, and parsing the JSON response.
- **Wrapping a third-party API with our own API** — why it helps: hiding API keys, controlling the response shape, adding caching and rate limits, and not being tightly coupled to one provider's format.
- **Environment variables** — keeping secrets like API keys in `.env`, loading them with `dotenv`, validating that required values exist, and ignoring `.env` in `.gitignore`.

## How to Run

Requires Node.js 20 or newer. Create a `.env` file in the project root with your Visual Crossing API key:

```bash
VISUAL_CROSSING_API_KEY=your-api-key
PORT=3000
```

Then install dependencies and start the server:

```bash
npm install
node server.js
```

The server runs at `http://localhost:3000`. Try it out:

```bash
curl "http://localhost:3000/api/weather?city=London"
```

## Project Structure

```text
07-weather-api-wrapper-service/
├── config/
│   └── env.js               # loads and validates environment variables
├── controllers/
│   └── weatherController.js # request handling, caching and error mapping
├── middleware/
│   ├── logger.js            # request and response-time logging
│   └── rateLimiter.js       # express-rate-limit configuration
├── routes/
│   └── weatherRoutes.js     # /api/weather route
├── services/
│   ├── weatherService.js    # calls and normalizes the Visual Crossing API
│   └── cacheService.js      # in-memory cache with a 10-minute TTL
├── app.js
├── server.js
└── README.md
```

## Author

Abukiya - 2026
