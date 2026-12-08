import fs from "node:fs/promises";
import { checkFileExists } from "./access.js";

export async function addTask(task) {
  let tasks;
  const timestamp = new Date().toISOString();
  if (await checkFileExists()) {
    const data = await fs.readFile("tasks.json", "utf-8");
    tasks = JSON.parse(data);
  } else {
    tasks = [];
  }
  tasks.push({
    id: crypto.randomUUID(),
    description: task,
    status: "todo",
    createdAt: timestamp,
    updatedAt: timestamp,
  });
  const updatedTasks = JSON.stringify(tasks, null, 2);
  await fs.writeFile("tasks.json", updatedTasks);
}
