import fs from "node:fs/promises";

export async function updatedTasks(id, newDescription) {
  try {
    const data = await fs.readFile("tasks.json", "utf-8");
    const tasks = JSON.parse(data);
    const tasks_length = tasks.length;
    for (let i = 0; i < tasks_length; i++) {
      if (i === id - 1) {
        console.log(
          `Upddated the task with id ${i + 1} and with description ${tasks[i].description} to ${newDescription}`,
        );
        tasks[i].description = newDescription;
        tasks[i].updatedAt = new Date().toISOString();
      }
    }
    const updatedTasks = JSON.stringify(tasks, null, 2);
    await fs.writeFile("tasks.json", updatedTasks);
  } catch {
    console.log("Error: Task not found");
  }
}
