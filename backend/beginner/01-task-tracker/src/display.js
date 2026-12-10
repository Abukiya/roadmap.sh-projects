import fs from "node:fs/promises";
export async function displayTasks() {
  const data = await fs.readFile("tasks.json", "utf-8");
  const tasks = JSON.parse(data);
  const tasks_length = tasks.length;
  for (let i = 0; i < tasks_length; i++) {
    console.log(
      `Task ID: ${i + 1}, Description: ${tasks[i].description} , Status: ${tasks[i].status}`,
    );
  }
}
