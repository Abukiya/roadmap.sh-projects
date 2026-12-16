import fs from "node:fs/promises";
import { checkFileExists } from "./access.js";

export async function addExpense(description, amount) {
  let expenses;

  if (await checkFileExists()) {
    const data = await fs.readFile("expenses.json", "utf-8");
    expenses = JSON.parse(data);
  } else {
    expenses = [];
  }
  expenses.push({
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    description: description,
    amount: amount,
  });
  const updatedexpense = JSON.stringify(expenses, null, 2);
  await fs.writeFile("expenses.json", updatedexpense);
}
