#!/usr/bin/env node
import { Command } from "commander";
import { addExpense } from "./add.js";
import { displayExpenses } from "./display.js";
import { deleteExpense } from "./task-delete.js";
import { summary } from "./summary.js";
// helper functions
// function addExpense(description, amount) {
//   console.log(`Adding expense: ${description} with amount: ${amount}`);
// }
//
// function listExpenses() {
//   console.log("Listing all expenses...");
// }
//
// function deleteExpense(id) {
//   console.log(`Deleting expense with ID: ${id}`);
// }

const program = new Command();

program
  .name("expense-tracker")
  .description("A simple CLI for tracking expenses")
  .version("1.0.0");

program
  .command("add <description> <amount>")
  .description("Add a new expense")
  .action((description, amount) => {
    addExpense(description, amount);
  });
program
  .command("list")
  .description("List all expenses")
  .action(() => {
    displayExpenses();
  });
program
  .command("delete <id>")
  .description("Delete an expense by ID")
  .action((id) => {
    deleteExpense(id);
  });
program
  .command("summary")
  .description("Display summary of expenses")
  .option("-m, --month <month>", "Filter expenses by month")
  .action((options) => {
    summary(options.month);
  });

program.parse();
