import { embedChunk } from "./embed.ts";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { db } from "./config/db.ts";
import pgvector from "pgvector/pg";

export async function ask(question: string) {
  const embedding = await embedChunk(question);

  console.time("retrieving data done");
  console.log();
  const query =
    "SELECT file_path, name, code, start_line, end_line, embedding <=> $1 as distance FROM chunks ORDER BY distance LIMIT 5;";
  const response = await db.query(query, [pgvector.toSql(embedding)]);
  const context = response.rows
    .map(
      (res) =>
        `file: ${res.file_path} | function: ${res.name} | lines ${res.start_line}-${res.end_line} | \n  ${res.code}`,
    )
    .join("\n\n");
  console.timeEnd("retrieving data done");

  console.time("question answered");

  const { text } = await generateText({
    model: openai("gpt-6-luna"),
    providerOptions: { openai: { think: false } },
    system: `You answer recruiters' questions about Ariunbold's code projects.
      Answer ONLY using the code context provided.
      Always name the function and file the answer comes from.
      If the context doesn't answer the question, say "I don't know based on the code I have."
      Explain in plain language a non-technical person can follow.`,
    prompt: `
      Code context: ${context}
      Question: ${question}`,
  });

  console.timeEnd("question answered");

  const testQuery =
    "SELECT name, embedding <=> $1 as distance FROM chunks ORDER BY distance LIMIT 10;";
  const testResponse = await db.query(testQuery, [pgvector.toSql(embedding)]);
  console.log(testResponse.rows);

  return text;
}
