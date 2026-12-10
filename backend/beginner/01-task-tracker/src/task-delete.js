import fs from "node:fs/promises";

export async function deleteTask(taskId) {
  const data = await fs.readFile("tasks.json", "utf-8");
  const tasks = JSON.parse(data);
  tasks.splice(taskId - 1, 1);
  const updatedTasks = JSON.stringify(tasks, null, 2);
  await fs.writeFile("tasks.json", updatedTasks);
}
