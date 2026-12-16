import fs from "node:fs/promises";
const filepath = "expenses.json";

export async function checkFileExists() {
  try {
    await fs.access(filepath);

    return true;
  } catch {
    console.log();
    return false;
  }
}
