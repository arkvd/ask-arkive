import { embed } from "ai";
import { openai } from "@ai-sdk/openai";
import { HttpError } from "./utils.ts";

export async function embedChunk(text: string) {
  console.time("Embedding done in");
  try {
    const { embedding } = await embed({
      model: openai.embedding("text-embedding-3-small"),
      value: text,
    });

    console.timeEnd("Embedding done in");
    return embedding;
  } catch (error) {
    console.error(error);
    throw new HttpError("Service failed", 500);
  }
}
