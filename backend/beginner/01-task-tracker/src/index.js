import { addTask } from "./add.js";
import { displayTasks } from "./display.js";
import { displaytasksbystatus } from "./diplay-by-status.js";
import { updatedTasks } from "./update.js";
import { markDone } from "./mark-done.js";
import { markinProgress } from "./mark-in-progress.js";
import { deleteTask } from "./task-delete.js";
const command = process.argv[2];
const commandsecond = process.argv[3];
const commandthird = process.argv[4];
if (command === "add" && commandsecond) {
  await addTask(commandsecond);
} else if (command === "list" && commandsecond) {
  displaytasksbystatus(commandsecond);
} else if (command === "list") {
  await displayTasks();
} else if (command === "update" && commandsecond && commandthird) {
  updatedTasks(commandsecond, commandthird);
} else if (command === "mark-done" && commandsecond) {
  markDone(commandsecond);
} else if (command === "mark-in-progress" && commandsecond) {
  markinProgress(commandsecond);
} else if (command === "delete" && commandsecond) {
  deleteTask(commandsecond);
}
