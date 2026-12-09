import { addTask } from "./add.js";
import { displayTasks } from "./display.js";
const command = process.argv[2];
const taskDescription = process.argv[3];

if (command === "add" && taskDescription) {
  await addTask(taskDescription);
} else if (command === "display") {
  await displayTasks();
}
