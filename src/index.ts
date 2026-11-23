import { collectFunctions } from "./chunk.ts";
import { readData } from "./read.ts";
import { scanProject } from "./scan.ts";

const { files, directories } = await scanProject(
  "/Users/arkive/Projects/clocked/",
);
// console.log("Files:", files);
// console.log("directories:", directories);
console.log("Files count:", files.length);
console.log("directories count:", directories.length);

const { filePath, data } = await readData(
  "/Users/arkive/Projects/clocked/client/src/components/Dashboard.tsx",
);

console.log("path: ", filePath);
// console.log("data: \n", data);
console.log(collectFunctions(filePath, data));
