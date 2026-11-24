import { collectFunctions, type Chunk } from "./chunk.ts";
import { readData } from "./read.ts";
import { scanProject } from "./scan.ts";
import { storeChunks } from "./store.ts";

const { files, directories } = await scanProject(
  "/Users/arkive/Projects/clocked/",
);

const chunks: Chunk[] = [];

for (const file of files) {
  const { filePath, data } = await readData(file);
  const functions = collectFunctions(filePath, data);
  chunks.push(...functions);
}
await storeChunks(chunks);

// console.log("Files:", files);
// console.log("directories:", directories);
// console.log(allFunctions);

console.log("Files count:", files.length);
console.log("Directories count:", directories.length);
console.log("Functions count:", chunks.length);
// console.log("Embedded Functions count:", embeddings.length);
