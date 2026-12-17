#!/usr/bin/env node
import { select, input, confirm } from "@inquirer/prompts";

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const random = randomNumber(1, 100);

async function matcher(frequesnce, initial) {
  const guess = await input({
    message: `You have ${frequesnce} chances Enter your guess: `,
  });

  if (random == guess) {
    frequesnce = frequesnce - 1;
    const tries = initial - frequesnce;
    console.log(
      `Congratulations! you have guessed the number with ${tries} attempts`,
    );
    const answer = await confirm({ message: "Do you went play again?" });
    answer ? mainmenu() : console.log("goodbye thank you for playing");
  } else if (random > guess) {
    console.log(`Incorrect! The number is greater than ${guess}`);
    frequesnce = frequesnce - 1;
    if (frequesnce > 0) {
      matcher(frequesnce, initial);
    } else {
      console.log(
        `You have failed to guess then number with ${initial} attempts`,
      );
      const answer = await confirm({ message: "Do you went play again?" });
      answer ? mainmenu() : console.log("goodbye thank you for playing");
    }
  } else {
    console.log(`Incorrect! The number is less than ${guess}`);
    frequesnce = frequesnce - 1;
    if (frequesnce > 0) {
      matcher(frequesnce, initial);
    } else {
      console.log(
        `You have failed to guess then number with ${initial} attempts`,
      );
      const answer = await confirm({ message: "Do you went play again?" });
      answer ? mainmenu() : console.log("goodbye thank you for playing");
    }
  }
}
async function mainmenu() {
  console.log("Welcome to the Number Guessing Game!");
  const level = await select({
    message: "plese select the difficulty level",
    choices: [
      {
        name: "easy",
        value: "easy",
        description: "you will get 10 chances to guess the number",
      },
      {
        name: "medium",
        value: "medium",
        description: "you will get 5 chances to guess the number",
      },
      {
        name: "hard",
        value: "hard",
        description: "you will get 3 chances to guess the number",
      },
    ],
  });
  // const guess = await input({ message: "Enter your guess: " });
  switch (level) {
    case "easy":
      matcher(3, 3);
      break;
    case "medium":
      matcher(5, 5);
      break;
    case "hard":
      matcher(10, 10);
      break;
  }
}
mainmenu();
