import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  "drizzle/migrations/0001_restrict_public_menu_document_reads.sql",
  "utf8",
);
const predicate = migration.match(/USING\s*\(key IN\s*\(([\s\S]*?)\)\)/i)?.[1];
if (!predicate) throw new Error("Missing explicit menu document allowlist");
const allowedKeys = [...predicate.matchAll(/'([^']+)'/g)].map((match) => match[1]);

describe("public menu document access", () => {
  it("allows only the seven recognized public menu documents", () => {
    expect(allowedKeys).toEqual([
      "foods", "wines", "wines:lovinapontadecampina",
      "drinks:fullanopraia", "drinks:golfinhobar",
      "drinks:lovinaseixas", "drinks:lovinapontadecampina",
    ]);
    expect(migration).toMatch(/TO anon, authenticated/);
    expect(migration).not.toMatch(/USING\s*\(true\)/i);
  });
  it.each(["private", "admin", "drinks:unknown", "wines:unknown"])(
    "denies unrecognized document %s", (key) => {
      expect(allowedKeys.includes(key)).toBe(false);
    },
  );
});