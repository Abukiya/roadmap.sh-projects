import { addTask } from "./add.js";

const command = process.argv[2];
const taskDescription = process.argv[3];

if (command === "add" && taskDescription) {
  await addTask(taskDescription);
}
