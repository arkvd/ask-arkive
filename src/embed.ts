import { embed, embedMany } from "ai";
import { openai } from "@ai-sdk/openai";

export async function embedChunk(text: string) {
  console.time("Embedding done in");
  const { embedding } = await embed({
    model: openai.embedding("text-embedding-3-small"),
    value: text,
  });

  console.timeEnd("Embedding done in");
  return embedding;
}

export async function embedManyChunk(texts: string[]) {
  const { embeddings } = await embedMany({
    model: openai.embedding("text-embedding-3-small"),
    values: texts,
  });

  return embeddings;
}
