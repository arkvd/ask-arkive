import { ollama } from "ai-sdk-ollama";
import { embed, embedMany } from "ai";

export async function embedChunk(text: string) {
  const { embedding } = await embed({
    model: ollama.embedding("nomic-embed-text"),
    value: text,
  });

  return embedding;
}

export async function embedManyChunk(texts: string[]) {
  const { embeddings } = await embedMany({
    model: ollama.embedding("nomic-embed-text"),
    values: texts,
  });

  return embeddings;
}
