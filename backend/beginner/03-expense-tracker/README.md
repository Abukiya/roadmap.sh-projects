# Expense Tracker CLI

A command-line expense tracker that stores expenses in a local `expenses.json` file. You add expenses, list them, update a description or amount, delete by ID and get a total — optionally filtered by month — all from the terminal. A solution for **Beginner Project #3 (Expense Tracker)** from [roadmap.sh](https://roadmap.sh/projects/expense-tracker).

## Screenshots

Not applicable — this is a CLI project with no browser UI. See the demo below for terminal output.

## Demo

```bash
$ npm start -- add coffee 5
$ npm start -- add books 20
$ npm start -- list

task id: 1, date: 2026-12-17 13:23, description: coffee , amount: 5
task id: 2, date: 2026-12-17 13:23, description: books , amount: 20

$ npm start -- summary
Total expenses: 25

$ npm start -- summary --month 12
Total expenses: 25

$ npm start -- update 1 --amount 6
Expense updated successfully (ID: 1)

$ npm start -- delete 2
$ npm start -- list
task id: 1, date: 2026-12-17 13:23, description: coffee , amount: 6
```

## Commands

| Command                     | What it does                                            |
| --------------------------- | ------------------------------------------------------- |
| `add <description> <amount>` | Adds an expense with a UUID and a `createdAt` timestamp |
| `list`                      | Prints every expense with its 1-based ID and date       |
| `update <id> [options]`     | Changes an expense's description and/or amount          |
| `delete <id>`               | Removes the expense at that 1-based position            |
| `summary [--month <month>]` | Sums all expenses, or only those in the given month     |
| `--help` / `--version`      | Generated automatically by Commander                    |

`update` accepts `-d, --description <description>` and `-a, --amount <amount>`; at least one is required, the description cannot be blank, and the amount must be a positive number. IDs shown by `list` are 1-based positions, not the stored UUIDs.

## Tech Stack

- **Node.js** with native ES modules (`"type": "module"`)
- **Commander.js** (`commander`) — command definitions, argument parsing, options and help
- **`node:fs/promises`** — reading and writing `expenses.json`
- **`crypto.randomUUID()`** — unique ID for each expense
- **`bin` entry** in `package.json` — exposes `expense-tracker` after `npm link`

## What I Learned

This project was my hands-on lesson in **Commander.js** and **designing CLI commands**:

- **A `Command` is the whole program** — `const program = new Command()` creates the root command. `.name()`, `.description()` and `.version()` define its identity, and `program.parseAsync()` at the end reads `process.argv` and runs the matching action.
- **Subcommands replace if/else routing** — `program.command("add <description> <amount>")` registers a subcommand. Commander matches the first argument, checks that the required arguments are present, and passes them to `.action((description, amount) => ...)`. No manual `process.argv[2]` switching needed.
- **`<required>` vs `[optional]`** — angle brackets mean the argument is mandatory and Commander errors if it is missing; square brackets are optional. The same syntax is used for option values like `--month <month>`.
- **Options become properties on the action's options object** — `.option("-d, --description <description>", "...")` registers a flag, and Commander passes an object with `options.description` and `options.amount` to the action callback. For `update <id>` the callback receives `(id, options)` — arguments first, options last.
- **Short and long flags in one string** — `"-a, --amount <amount>"` gives the same option two names for free, and the description string appears in `--help`.
- **Help is generated, not hand-written** — adding commands and options automatically produces the usage text, command list and per-command help (`node index.js help update`), plus `-V, --version`.
- **Async actions need `parseAsync()`** — the action handlers are `async` (they `await` file I/O), so the entry point uses `await program.parseAsync()` to make sure errors and promises finish before the process exits.
- **Errors belong in the action, not raw stack traces** — `update` validates input in `update.js` and throws readable `Error`s; the `update` action catches them, prints `Error updating expense: ...` to stderr and sets `process.exitCode = 1`.
- **Each command is a small module** — `add.js`, `display.js`, `update.js`, `task-delete.js` and `summary.js` each export one function, while `index.js` only wires them to Commander. `access.js` checks whether `expenses.json` exists.
- **The `bin` field makes it a real tool** — `"bin": { "expense-tracker": "./index.js" }` plus the `#!/usr/bin/env node` shebang means `npm link` installs an `expense-tracker` command on your PATH.
- **The `--` rule still applies** — npm swallows flags meant for the script, so `npm start -- summary --month 12` forwards `--month 12` to the CLI.
- **Data on disk is the database** — expenses are read from `expenses.json`, mutated in memory and written back with `JSON.stringify(expenses, null, 2)` so the file stays readable for debugging. Each record stores `id` (UUID), `createdAt`, `description` and `amount`.
- **Formatting dates for humans** — `createdAt` is stored as ISO, and `formatTime()` in `display.js` renders it as local `YYYY-MM-DD HH:MM`, falling back to `unknown time` for an invalid date.

Things I'd improve next time: look up expenses by their stored UUID (or remove the unused UUID and use positional IDs consistently), validate the amount in `add` just like `update` does, store amounts as numbers instead of strings, make `delete` report a missing ID instead of silently doing nothing, let `summary --month` accept a year or check for invalid months, resolve `expenses.json` relative to the project instead of the current directory, and give `list` a nicer table layout.

## Project Structure

```
03-expense-tracker/
├── package.json        # bin entry + commander dependency
├── expenses.json       # the "database"
├── index.js            # Commander setup: commands, options, actions
├── add.js              # addExpense(description, amount)
├── display.js          # displayExpenses() + formatTime()
├── update.js           # updateExpense(id, options) with validation
├── task-delete.js      # deleteExpense(id)
├── summary.js          # summary(month)
└── access.js           # checkFileExists()
```

## How to Run

Requires Node.js 20+ (for `crypto.randomUUID` without an import).

```bash
npm install

npm start -- add coffee 5
npm start -- list
npm start -- update 1 --amount 6
npm start -- update 1 --description "morning coffee"
npm start -- summary
npm start -- summary --month 12
npm start -- delete 1
```

You can also call Node directly, or link it as a global command:

```bash
node index.js add coffee 5
node index.js --help

npm link
expense-tracker list
```

The `--` is needed so npm forwards the arguments to the script instead of swallowing them.

## Author

Abukiya - 2026
