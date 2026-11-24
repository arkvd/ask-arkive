import pg from "pg";
import { DATABASE } from "./env.ts";
import pgvector from "pgvector/pg";

const { Pool } = pg;

export const db = new Pool({
  connectionString: DATABASE,
  // ssl:
  //   process.env.NODE_ENV === "production"
  //     ? {
  //         rejectUnauthorized: false,
  //       }
  //     : false,
}).on("connect", async (client) => {
  await pgvector.registerTypes(client);
});
