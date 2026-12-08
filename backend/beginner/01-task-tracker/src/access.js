import fs from "node:fs/promises";
const filepath = "tasks.json";

export async function checkFileExists() {
  try {
    await fs.access(filepath);
    console.log("File exists. proceeding to read the file...");
    return true;
  } catch {
    console.log(
      "File does not exist. send frendily message to the user to create the file first.",
    );
    return false;
  }
}
