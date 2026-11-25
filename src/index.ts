import { collectFunctions, type Chunk } from "./chunk.ts";
import { readData } from "./read.ts";
import { scanProject } from "./scan.ts";
import { storeChunks } from "./store.ts";

const projectPaths = [
  {
    path: "/Users/arkive/Projects/clocked/",
    name: "Clocked",
  },
  {
    path: "/Users/arkive/Projects/raycast-ram/",
    name: "RAM Monitor",
  },
];

for (const projectPath of projectPaths) {
  const { files, directories } = await scanProject(projectPath.path);

  const chunks: Chunk[] = [];

  for (const file of files) {
    const { filePath, data } = await readData(file);
    const functions = collectFunctions(filePath, data, projectPath.name);
    chunks.push(...functions);
  }
  await storeChunks(chunks);

  console.log("Files:", files);
  console.log("directories:", directories);

  console.log("Files count:", files.length);
  console.log("Directories count:", directories.length);
  console.log("Functions count:", chunks.length);
}
