# GitHub User Activity CLI

A command-line tool that fetches a GitHub user's recent public activity and prints it as
readable one-liners — pushes, stars, issues, pull requests, releases and more. A solution
for **Beginner Project #2 (GitHub User Activity)** from
[roadmap.sh](https://roadmap.sh/projects/github-user-activity).

## Demo

```bash
$ npm start -- sindresorhus
Fetching GitHub activity for user: sindresorhus
Recent activity for sindresorhus:
• [2026-12-15 15:56] Published release v5.1.0 in chalk/supports-hyperlinks
• [2026-12-15 15:56] Closed issue #13 "Add CodeBuddy terminal support" in chalk/supports-hyperlinks
• [2026-12-14 22:21] Pushed to main in sindresorhus/eslint-plugin-unicorn
• [2026-12-14 22:19] Pushed to main in sindresorhus/eslint-node-test
• [2026-12-14 17:00] Created branch ss/review-issue-4097-and-missing in sindresorhus/eslint-plugin-unicorn
• [2026-12-14 22:41] Published release v0.35.0 in xojs/eslint-config-xo-react
• [2026-12-14 22:21] Merged pull request #4100 "..." in sindresorhus/eslint-plugin-unicorn

$ npm start -- octocat
Fetching GitHub activity for user: octocat
No recent public activity found for octocat.

$ npm start -- definitely-not-a-real-user-xyz
GitHub user "definitely-not-a-real-user-xyz" not found.
$ echo $?
1
```

## Usage

| Command                       | What it does                                          |
| ----------------------------- | ----------------------------------------------------- |
| `npm start -- <username>`     | Prints the user's recent public activity              |
| `node index.js <username>`    | Same thing, calling Node directly                     |
| `github-user-activity <name>` | Runs it as a global command after `npm link` (via `bin`) |

The argument is a GitHub username, not a full URL — the CLI builds the API URL itself.

## Tech Stack

- **Node.js 20+** with native ES modules (`"type": "module"`)
- **`fetch`** - the built-in HTTP client, no request library needed
- **`dotenv`** - the only dependency; loads `GITHUB_TOKEN` from a local `.env`
- **`process.argv`** - reading the username off the command line
- **GitHub REST API** - `GET /users/:username/events/public`
- No framework, no argument-parsing library

## What I Learned

This project was my hands-on lesson in **CLI development** and **how a CLI talks to an
API**:

- **A CLI is just a program with a contract** - the shebang (`#!/usr/bin/env node`) makes
  `index.js` executable, and the `bin` entry in `package.json` maps the command name
  `github-user-activity` to the file, so `npm link` installs it like any other global tool.
- **`process.argv` is still the input** - `node index.js sindresorhus` arrives as
  `["node", "index.js", "sindresorhus"]`, so `process.argv[2]` is the username. The first
  two slots are always the runtime and the script path.
- **Exit codes are part of the interface** - scripts are chained with `&&` and checked by
  CI, so success exits `0` and every failure (missing username, API error) exits `1` with
  `process.exit(1)`.
- **stdout vs stderr** - normal output goes to `console.log`, errors to `console.error`,
  so `node index.js user > activity.txt` saves the report while the error message still
  shows on the terminal.
- **npm eats arguments unless you use `--`** - `npm start sindresorhus` passes nothing to
  the script; `npm start -- sindresorhus` forwards it. That `--` is the npm/CLI boundary.
- **Building the request URL** - the endpoint is
  `https://api.github.com/users/<username>/events/public`, and the username is wrapped in
  `encodeURIComponent()` so a weird input can't break out of the path and change the URL.
- **Auth in a CLI means env vars, never hard-coded** - a token committed to the repo is a
  leaked credential, so the token lives in `.env` (git-ignored), is read with
  `import "dotenv/config"`, and sent as `Authorization: Bearer <token>`. The `Accept:
  application/vnd.github+json` header asks for the current API version's JSON.
- **Reading status codes deliberately** - `response.ok` is checked first, then the status
  is mapped to a human message: `404` → user not found, `403` → rate limit or bad token,
  anything else → the HTTP code. A CLI should never print a raw stack trace at a user.
- **Rate limits are real** - unauthenticated requests get 60/hour, authenticated ones
  5,000/hour, which is exactly why the token exists; `403` is how GitHub says "slow down".
- **The API's data shape isn't the output's shape** - GitHub returns typed event objects
  (`PushEvent`, `PullRequestEvent`, ...), and a `switch` over `event.type` turns each into
  one readable sentence. Defensive `?.` and `??` handle fields that are missing, since the
  payload shape differs per event type.
- **Timestamps need formatting** - `created_at` arrives as an ISO string, so it's parsed
  and rendered as local `YYYY-MM-DD HH:MM`; an invalid date prints `unknown time` instead
  of `NaN`.
- **Empty states are normal** - a user with no recent activity isn't an error, so it gets
  a friendly message and exit `0`.

Things I'd improve next time: handle `401` explicitly (a missing/invalid token currently
falls through to the generic HTTP error), make the token optional so unauthenticated
requests still work for casual use, paginate with `?per_page=`, add a `--help` flag, and
follow the `Link` header when GitHub says there are more events.

## Project Structure

```
02-github-user-actvity/
├── .env                # GITHUB_TOKEN (never committed)
├── package.json        # bin entry + dotenv dependency
└── index.js            # everything: argv → fetch → format → print
```

`index.js` is intentionally one file: `formatTime()` and `formatEvent()` are pure
functions, the fetch + error handling sits in one `try/catch`, and the whole program is
about 110 lines.

## How to Run

Requires Node.js 18+ (for the built-in `fetch`).

```bash
npm install

# create a .env file with your token
echo 'GITHUB_TOKEN=your_token_here' > .env

npm start -- octocat
node index.js octocat
```

The token is a GitHub personal access token (a classic token with no scopes is enough for
public events). Without it, GitHub answers `401` and the CLI exits with an error.

To run it as a real global command:

```bash
npm link
github-user-activity octocat
```

The `--` is needed so npm forwards the arguments to the script instead of swallowing
them.

## Author

Abukiya - 2026
