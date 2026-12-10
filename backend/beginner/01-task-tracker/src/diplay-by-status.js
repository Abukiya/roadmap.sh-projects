import fs from "node:fs/promises";
export async function displaytasksbystatus(status) {
  try {
    const data = await fs.readFile("tasks.json", "utf-8");
    const tasks = JSON.parse(data);
    const tasks_length = tasks.length;
    for (let i = 0; i < tasks_length; i++) {
      if (tasks[i].status === status) {
        console.log(
          `task id: ${i + 1}, description: ${tasks[i].description} , status: ${tasks[i].status}`,
        );
      } else {
        continue;
      }
    }
  } catch {
    console.log("no tasks found. please add a task first.");
  }
}
