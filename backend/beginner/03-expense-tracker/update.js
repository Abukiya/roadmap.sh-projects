import fs from "node:fs/promises";

export async function updateExpense(id, { description, amount }) {
  const expenseId = Number(id);
  if (!Number.isSafeInteger(expenseId) || expenseId < 1) {
    throw new Error("ID must be a positive integer.");
  }
  if (description === undefined && amount === undefined) {
    throw new Error("Provide a description, an amount, or both.");
  }
  if (description !== undefined && description.trim() === "") {
    throw new Error("Description cannot be empty.");
  }
  if (amount !== undefined && (!Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
    throw new Error("Amount must be a positive number.");
  }

  const data = await fs.readFile("expenses.json", "utf-8");
  const expenses = JSON.parse(data);
  if (!Array.isArray(expenses)) {
    throw new Error("Expenses data must be a JSON array.");
  }

  const expense = expenses[expenseId - 1];
  if (!expense) {
    throw new Error(`Expense with ID ${expenseId} not found.`);
  }

  if (description !== undefined) expense.description = description;
  if (amount !== undefined) expense.amount = amount;

  await fs.writeFile("expenses.json", JSON.stringify(expenses, null, 2));
  console.log(`Expense updated successfully (ID: ${expenseId})`);
}
