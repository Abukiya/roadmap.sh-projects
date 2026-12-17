# Number Guessing Game CLI

A command-line number guessing game that asks the player to choose a difficulty
level, then enter guesses until they find a random number from 1 to 100 or use
all of their chances. A solution for **Beginner Backend Project #4 (Number
Guessing Game)** from [roadmap.sh](https://roadmap.sh/projects/number-guessing-game).

## Screenshots

Not applicable - this is an interactive CLI project with no browser UI.

## Demo

```text
$ npm start
Welcome to the Number Guessing Game!
? plese select the difficulty level (Use arrow keys)
> easy
  medium
  hard
You have 3 chances Enter your guess:
```

## Tech Stack

- **Node.js** with native ES modules (`"type": "module"`)
- **`@inquirer/prompts`** - interactive terminal prompts
- **Inquirer `select`** - choosing the difficulty level
- **Inquirer `input`** - entering a number guess
- **Inquirer `confirm`** - choosing whether to play again

## What I Learned

I learned how to use `@inquirer/prompts` in a Node.js CLI:

- **`select`** displays an arrow-key difficulty menu and returns the selected value.
- **`input`** collects the player's guess as terminal text.
- **`confirm`** presents a yes/no prompt for replaying the game.

I also practiced combining interactive prompts with game state, random number
generation, recursive guesses and user-facing terminal messages.

## Project Structure

```text
04-number-guessing-game/
├── package.json
├── package-lock.json
└── index.js
```

## How to Run

Requires Node.js and npm.

```bash
npm install
npm start
```

You can also call Node directly:

```bash
node index.js
```

To install it as a global command:

```bash
npm link
number-guessing-game
```

## Author

Abukiya - 2026
