import fs from "node:fs/promises";
export async function summary(month) {
  try {
    const data = await fs.readFile("expenses.json", "utf-8");
    const expenses = JSON.parse(data);
    let summary = 0;
    let filteredExpenses = expenses;

    if (month) {
      filteredExpenses = expenses.filter((expense) => {
        return new Date(expense.createdAt).getMonth() + 1 === Number(month);
      });
    }
    const expenses_length = filteredExpenses.length;
    for (let i = 0; i < expenses_length; i++) {
      summary = summary + parseInt(filteredExpenses[i].amount);
    }
    console.log(`Total expenses: ${summary}`);
  } catch {
    console.log("no tasks found. please add a task first.");
  }
}
