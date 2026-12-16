#!/usr/bin/env node

import { Command } from "commander";
// helper functions
function addExpense(description) {
  console.log(`Adding expense: ${description}`);
}

function listExpenses() {
  console.log("Listing all expenses...");
}

function deleteExpense(id) {
  console.log(`Deleting expense with ID: ${id}`);
}

const program = new Command();

program
  .name("expense-tracker")
  .description("A simple CLI for tracking expenses")
  .version("1.0.0");

program
  .command("add <description>")
  .description("Add a new expense")
  .action((description) => {
    addExpense(description);
  });
program
  .command("list")
  .description("List all expenses")
  .action(() => {
    listExpenses();
  });
program
  .command("delete <id>")
  .description("Delete an expense by ID")
  .action((id) => {
    deleteExpense(id);
  });

program.parse();
