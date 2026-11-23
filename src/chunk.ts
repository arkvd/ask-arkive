import Parser from "tree-sitter";
import typescript from "tree-sitter-typescript";

const parser = new Parser();

export function collectFunctions(data: string) {
  parser.setLanguage(typescript.tsx);
  console.log("DATA: ", data);
  const tree = parser.parse(data);
  const treeNode = tree.rootNode;
  const nodeFunctionTypes = ["function_declaration", "arrow_function"];
  const functions = treeNode.descendantsOfType(nodeFunctionTypes);
  console.log(functions[0].childForFieldName("body")?.text);
  console.log(functions[0].parent?.childForFieldName("name")?.text);
  const functionNames = functions.map(
    (fn) =>
      fn.childForFieldName("name")?.text ||
      fn.parent?.childForFieldName("name")?.text,
  );
  console.log(functionNames);

  // DEBUG
  // console.log(treeNode.hasError);
  // console.log(treeNode.toString());
}

// const tree = parser.parse(sourceCode);
// console.log(tree.rootNode.toString());
// const callExpression = tree?.rootNode?.child(1).firstChild;
// console.log(callExpression);
