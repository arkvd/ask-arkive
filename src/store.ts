import type { Chunk } from "./chunk.ts";
import { db } from "./config/db.ts";
import { embedChunk } from "./embed.ts";
import pgvector from "pgvector/pg";

export async function storeChunks(chunks: Chunk[]) {
  for (const chunk of chunks) {
    const { filePath, name, startLine, endLine, text, project } = chunk;
    const embedding = await embedChunk(` ${filePath} ${name} ${text} `);

    const query =
      "insert into chunks (file_path, name, code, embedding, start_line, end_line, project) values ($1, $2, $3, $4, $5, $6, $7)";
    const values = [
      filePath,
      name,
      text,
      pgvector.toSql(embedding),
      startLine,
      endLine,
      project,
    ];
    await db.query(query, values);
  }
  console.log("Chunks count:", chunks.length);
}
