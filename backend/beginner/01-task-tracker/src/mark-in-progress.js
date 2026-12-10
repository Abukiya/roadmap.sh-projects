import fs from "node:fs/promises";

export async function markinProgress(id) {
  const data = await fs.readFile("tasks.json", "utf-8");
  const tasks = JSON.parse(data);
  const tasks_length = tasks.length;
  const newStatus = "in-progress";
  for (let i = 0; i < tasks_length; i++) {
    if (i === id - 1) {
      console.log(
        `Upddated the task with id ${i + 1} and with status ${tasks[i].status} to ${newStatus}`,
      );
      tasks[i].status = newStatus;
      tasks[i].updatedAt = new Date().toISOString();
    }
  }

  const updatedTasks = JSON.stringify(tasks, null, 2);
  await fs.writeFile("tasks.json", updatedTasks);
}
