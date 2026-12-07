import pg from "pg";
import { DATABASE } from "./env.ts";
import pgvector from "pgvector/pg";

const { Pool } = pg;

export const db = new Pool({
  connectionString: DATABASE,
  onConnect: async (client) => {
    await pgvector.registerTypes(client);
  },
  // ssl:
  //   process.env.NODE_ENV === "production"
  //     ? {
  //         rejectUnauthorized: false,
  //       }
  //     : false,
});
