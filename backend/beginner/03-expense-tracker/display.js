import fs from "node:fs/promises";

function formatTime(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "unknown time";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
export async function displayExpenses() {
  try {
    const data = await fs.readFile("expenses.json", "utf-8");
    const expenses = JSON.parse(data);
    const expenses_length = expenses.length;
    for (let i = 0; i < expenses_length; i++) {
      console.log(
        `task id: ${i + 1}, date: ${formatTime(expenses[i].createdAt)}, description: ${expenses[i].description} , amount: ${expenses[i].amount} `,
      );
    }
  } catch {
    console.log("no expenses found. please add a expenses first.");
  }
}
