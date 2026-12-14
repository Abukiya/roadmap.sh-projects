# Task Tracker CLI

A command-line task tracker that stores tasks in a local `tasks.json` file. You add
tasks, list them, move them between `todo` / `in-progress` / `done`, rename them and
delete them — all from the terminal. A solution for **Beginner Project #1 (Task
Tracker)** from [roadmap.sh](https://roadmap.sh/projects/task-tracker).

## Demo

```bash
$ npm start -- add "buy groceries"
$ npm start -- add "finish the CLI project"
$ npm start -- list

task id: 1, description: buy groceries , status: todo
task id: 2, description: finish the CLI project , status: todo

$ npm start -- mark-in-progress 1
Upddated the task with id 1 and with status todo to in-progress

$ npm start -- mark-done 1
Upddated the task with id 1 and with status in-progress to done

$ npm start -- list done
task id: 1, description: buy groceries , status: done

$ npm start -- update 2 "finish the CLI project and write the README"
Upddated the task with id 2 and with description finish the CLI project to finish the CLI project and write the README

$ npm start -- delete 2
```

## Commands

| Command                           | What it does                                            |
| --------------------------------- | ------------------------------------------------------- |
| `add <description>`               | Creates a task with status `todo`                       |
| `list`                            | Prints every task                                       |
| `list <status>`                   | Prints only tasks with that status                      |
| `update <id> <description>`       | Renames a task and refreshes its `updatedAt`            |
| `mark-in-progress <id>`           | Sets the task status to `in-progress`                   |
| `mark-done <id>`                  | Sets the task status to `done`                           |
| `delete <id>`                     | Removes the task                                        |

Valid statuses are `todo`, `in-progress` and `done`. Task IDs are the 1-based numbers
shown by `list`.

## Tech Stack

- **Node.js** with native ES modules (`"type": "module"`)
- **`node:fs/promises`** - reading and writing `tasks.json`
- **`process.argv`** - the entire command-line parser
- **`crypto.randomUUID()`** - generating a unique ID for every task
- No dependencies, no framework, no argument-parsing library

## What I Learned

This project was my hands-on lesson in **building a CLI and accepting input from the
user**:

- **`process.argv` is the input** - a CLI app doesn't get a form or a text box, it gets
  an array of strings. `node src/index.js add "buy milk"` arrives as
  `["node", "src/index.js", "add", "buy milk"]`, so the first two entries are always
  the runtime and the script path.
- **Reading arguments by position** - I take the first real input from
  `process.argv[2]` (the command) and the following ones from `process.argv[3]` and
  `process.argv[4]` (the arguments that command expects).
- **Dispatching on the command** - `index.js` is a thin `if / else if` router. It checks
  which command was passed and only calls the matching function, which keeps every
  operation in its own small module instead of one giant script.
- **Validating input before acting** - each branch also checks that the required
  arguments exist (`command === "add" && commandsecond`). A missing argument should be
  rejected up front rather than crash halfway through the work.
- **A command's shape is its contract** - `add` takes one argument, `update` takes two,
  `delete` takes an ID. Designing those shapes is most of what "designing a CLI" means.
- **Persistence lives on disk** - there is no database. Tasks are read from
  `tasks.json`, changed in memory, then written back with
  `fs.writeFile(path, JSON.stringify(tasks, null, 2))`. The pretty-printed JSON is
  deliberately readable so the file works as the app's database *and* as a debugging
  window.
- **Async file I/O** - everywhere the code touches the file it `await`s the promise
  version of `fs`, so nothing blocks on disk access.
- **IDs are stable, display numbers are positional** - every task stores a
  `crypto.randomUUID()` in `id`, while the CLI addresses tasks by their 1-based
  position in the list, so `i === id - 1` maps the typed number back to an array index.
- **Timestamps tell the story** - `createdAt` is set once on creation; `updatedAt` is
  rewritten by `update`, `mark-done` and `mark-in-progress`.
- **Small modules, one job each** - `add.js`, `display.js`, `update.js`,
  `mark-done.js`, `mark-in-progress.js`, `task-delete.js` and `access.js` each expose
  one function, and `index.js` wires them together.
- **Graceful empty state** - `list` catches a missing or unreadable file and prints
  `no tasks found. please add a task first.` instead of dumping a stack trace.

Things I'd improve next time: move `tasks.json` next to the code (it currently writes
to the directory you run from), look tasks up by their UUID instead of their position,
modularize the duplicated mark-done / mark-in-progress logic, show a short help message
when no command matches, and print `[ ]` / `[-]` / `[x]` checkboxes so the output reads
better.

## Project Structure

```
01-task-tracker/
├── package.json
├── tasks.json            # the "database"
└── src/
    ├── index.js          # reads process.argv and routes the command
    ├── add.js
    ├── display.js
    ├── diplay-by-status.js
    ├── update.js
    ├── mark-done.js
    ├── mark-in-progress.js
    ├── task-delete.js
    └── access.js         # checks whether tasks.json exists
```

## How to Run

Requires Node.js 20+ (for `crypto.randomUUID` without an import).

```bash
npm start -- add "buy groceries"
npm start -- list
npm start -- list todo
npm start -- mark-in-progress 1
npm start -- mark-done 1
npm start -- update 1 "buy groceries and cook"
npm start -- delete 1
```

The `--` is needed so npm forwards the arguments to the script instead of swallowing
them. You can also call Node directly:

```bash
node src/index.js add "buy groceries"
```

## Author

Abukiya - 2026
