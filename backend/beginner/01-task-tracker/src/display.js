import fs from "node:fs/promises";
export async function displayTasks() {
  const data = await fs.readFile("tasks.json", "utf-8");
  const tasks = JSON.parse(data);
  for (const task of tasks) {
    console.log(`ID: ${task.id}`);
    console.log(task.description);
  }
}
