import { collectChunks, type Chunk } from "./chunk.ts";
import { readData } from "./read.ts";
import { scanProject } from "./scan.ts";
import { storeChunks } from "./store.ts";

const projects = [
  {
    path: "/Users/arkive/Projects/hotel-revenue-report",
    name: "Hotel Revenue Report",
  },
  {
    path: "/Users/arkive/Projects/clocked/",
    name: "Clocked",
  },
  {
    path: "/Users/arkive/Projects/raycast-ram/",
    name: "RAM Monitor",
  },
  {
    path: "/Users/arkive/Projects/about-me/",
    name: "About me",
  },
  {
    path: "/Users/arkive/Projects/ask-arkive/",
    name: "Ask Arkive",
  },
  {
    path: "/Users/arkive/Projects/ask-sql/",
    name: "Ask SQL",
  },
];

for (const project of projects) {
  const { files, directories } = await scanProject(project.path);

  const chunks: Chunk[] = [];

  for (const file of files) {
    const { filePath, data } = await readData(file);
    const fileChunks = collectChunks(filePath, data, project.name);
    chunks.push(...fileChunks);
  }
  await storeChunks(chunks);

  console.log("Files:", files);
  console.log("directories:", directories);

  console.log("Files count:", files.length);
  console.log("Directories count:", directories.length);
  console.log("Chunks count:", chunks.length);
}
