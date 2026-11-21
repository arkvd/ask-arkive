import { readFile } from "fs/promises";

export async function readData(filePath: string) {
  const content = await readFile(filePath, "utf-8");
  return { filePath, data: content };
}
