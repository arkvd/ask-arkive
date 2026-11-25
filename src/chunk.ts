import path from "node:path";
import Parser from "tree-sitter";
import typescript from "tree-sitter-typescript";

const parser = new Parser();

type Grammar = typeof typescript.tsx;

export type Chunk = {
  filePath: string;
  name: string;
  startLine: number;
  endLine: number;
  text: string;
  project: string;
};

const grammars: Record<string, Grammar> = {
  ".ts": typescript.typescript,
  ".tsx": typescript.tsx,
};

function getGrammar(filePath: string): Grammar | undefined {
  const ext = path.extname(filePath).toLowerCase();
  return grammars[ext];
}

export function collectFunctions(
  filePath: string,
  data: string,
  projectName: string,
): Chunk[] {
  const grammar = getGrammar(filePath);
  if (!grammar) return [];
  parser.setLanguage(grammar);

  const tree = parser.parse(data);
  const nodeFunctionTypes = ["function_declaration", "arrow_function"];
  const functions = tree.rootNode.descendantsOfType(nodeFunctionTypes);

  const chunks: Chunk[] = [];

  for (const fn of functions) {
    const name =
      fn.childForFieldName("name")?.text ||
      fn.parent?.childForFieldName("name")?.text;

    if (!name) continue;

    chunks.push({
      filePath,
      name,
      startLine: fn.startPosition.row + 1,
      endLine: fn.endPosition.row + 1,
      text: fn.text,
      project: projectName,
    });
  }

  return chunks;
}
