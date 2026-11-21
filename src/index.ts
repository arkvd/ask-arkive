import { scanProject } from "./scan.ts";

const { files, directories } = await scanProject(
  "/Users/arkive/Projects/clocked/",
);
console.log("Files:", files);
console.log("directories:", directories);
console.log("Files count:", files.length);
console.log("directories count:", directories.length);
