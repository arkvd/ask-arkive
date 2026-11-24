import { embedChunk } from "./embed.ts";
import { ollama } from "ai-sdk-ollama";
import { generateText } from "ai";
import { db } from "./config/db.ts";
import pgvector from "pgvector/pg";

async function ask() {
  const question = process.argv[2];
  const embedding = await embedChunk(`search_query: ${question}`);

  const query =
    "SELECT file_path, name, code, start_line, end_line, embedding <=> $1 as distance FROM chunks ORDER BY distance LIMIT 5;";
  const response = await db.query(query, [pgvector.toSql(embedding)]);

  const context = response.rows
    .map(
      (res) =>
        `file: ${res.file_path} | function: ${res.name} | lines ${res.start_line}-${res.end_line} | \n  ${res.code}`,
    )
    .join("\n\n");

  const { text } = await generateText({
    model: ollama("qwen3.5:4b"),
    providerOptions: { ollama: { think: false } },
    system: `You answer recruiters' questions about Ariunbold's code projects.
Answer ONLY using the code context provided.
Always name the function and file the answer comes from.
If the context doesn't answer the question, say "I don't know based on the code I have."
Explain in plain language a non-technical person can follow.`,
    prompt: `Code context:
${context}

Question: ${question}`,
  });

  console.log(text);
}

ask();
