import fs from "node:fs/promises";
export async function displayTasks() {
  try {
    const data = await fs.readFile("tasks.json", "utf-8");
    const tasks = JSON.parse(data);
    const tasks_length = tasks.length;
    for (let i = 0; i < tasks_length; i++) {
      console.log(
        `task id: ${i + 1}, description: ${tasks[i].description} , status: ${tasks[i].status}`,
      );
    }
  } catch {
    console.log("no tasks found. please add a task first.");
  }
}
