import { embedChunk } from "./embed.ts";
// import { ollama } from "ai-sdk-ollama";
// import { generateText } from "ai";
import { db } from "./config/db.ts";
import pgvector from "pgvector/pg";

async function ask() {
  const question = process.argv[2];
  const embedding = await embedChunk(`search_document: ${question}`);

  const query =
    "SELECT name, embedding <=> $1 as distance FROM chunks ORDER BY distance LIMIT 5;";
  const response = await db.query(query, [pgvector.toSql(embedding)]);

  console.log(response.rows);

  // const { text } = await generateText({
  //   model: ollama("qwen3.5:4b"),
  //   providerOptions: { ollama: { think: false } },
  //   prompt: question,
  // });
  // console.log(text);
}

ask();
