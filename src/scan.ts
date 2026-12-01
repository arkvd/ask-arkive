import fs from "node:fs/promises";
import path from "node:path";

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "ui",
  "media",
  "assets",
  ".vercel",
]);
const IGNORED_FILES = new Set([
  ".DS_Store",
  ".env",
  "package-lock.json",
  "theme-provider.tsx",
  "raycast-env.d.ts",
  "CHANGELOG.md",
]);
const IGNORED_EXTENSIONS = new Set([".log", ".lock", ".svg"]);

function shouldIgnoreFile(fileName: string) {
  if (IGNORED_FILES.has(fileName) || fileName.startsWith(".env")) return true;
  const ext = path.extname(fileName).toLowerCase();
  return IGNORED_EXTENSIONS.has(ext);
}

export async function scanProject(dirPath: string) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const files: string[] = [];
  const directories: string[] = [];

  await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name)) return;

        directories.push(fullPath);
        const nested = await scanProject(fullPath);
        files.push(...nested.files);
        directories.push(...nested.directories);
      } else if (entry.isFile()) {
        if (shouldIgnoreFile(entry.name)) return;
        files.push(fullPath);
      }
    }),
  );

  return { files, directories };
}
