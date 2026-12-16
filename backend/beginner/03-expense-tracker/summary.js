import fs from "node:fs/promises";
export async function summary() {
  try {
    const data = await fs.readFile("expenses.json", "utf-8");
    const expenses = JSON.parse(data);
    const expenses_length = expenses.length;
    let summary = 0;
    for (let i = 0; i < expenses_length; i++) {
      summary = summary + parseInt(expenses[i].amount);
    }
    console.log(`Total expenses: ${summary}`);
  } catch {
    console.log("no tasks found. please add a task first.");
  }
}
