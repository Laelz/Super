import { readdir } from "node:fs/promises";
import path from "node:path";
import { sql } from "@/db/client";

const run = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS __migrations (
      id serial PRIMARY KEY,
      name text NOT NULL UNIQUE,
      created_at timestamp NOT NULL DEFAULT now()
    )
  `;

  const dir = path.resolve(import.meta.dir, "../../drizzle");
  const files = (await readdir(dir)).filter((file) => file.endsWith(".sql")).sort();

  for (const file of files) {
    const already = await sql<{ name: string }[]>`
      SELECT name FROM __migrations WHERE name = ${file}
    `;

    if (already.length > 0) {
      continue;
    }

    const content = await Bun.file(path.join(dir, file)).text();
    await sql.begin(async (trx) => {
      await trx.unsafe(content);
      await trx`INSERT INTO __migrations (name) VALUES (${file})`;
    });
  }

  console.log("Migrations applied successfully.");
  process.exit(0);
};

run().catch((error) => {
  console.error("Migration failed", error);
  process.exit(1);
});
