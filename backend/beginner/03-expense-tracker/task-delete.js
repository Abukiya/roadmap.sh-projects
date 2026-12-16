import fs from "node:fs/promises";

export async function deleteExpense(Id) {
  const data = await fs.readFile("expenses.json", "utf-8");
  const expenses = JSON.parse(data);
  expenses.splice(Id - 1, 1);
  const updatedTasks = JSON.stringify(expenses, null, 2);
  await fs.writeFile("expenses.json", updatedTasks);
}
