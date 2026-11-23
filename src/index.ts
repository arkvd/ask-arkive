import { collectFunctions, type Chunk } from "./chunk.ts";
import { embedManyChunk } from "./embed.ts";
import { readData } from "./read.ts";
import { scanProject } from "./scan.ts";

const { files, directories } = await scanProject(
  "/Users/arkive/Projects/clocked/",
);

const allFunctions: Chunk[] = [];

for (const file of files) {
  const { filePath, data } = await readData(file);
  const functions = collectFunctions(filePath, data);
  allFunctions.push(...functions);
}

// console.log("Files:", files);
// console.log("directories:", directories);
// console.log(allFunctions);

const embeddings = await embedManyChunk(allFunctions.map((fn) => fn.text));
console.log(embeddings);

console.log("Files count:", files.length);
console.log("Directories count:", directories.length);
console.log("Functions count:", allFunctions.length);
console.log("Embedded Functions count:", embeddings.length);
