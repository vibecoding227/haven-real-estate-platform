import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  resolve(
    process.cwd(),
    "supabase/migrations/202607240001_haven_customer_accounts.sql",
  ),
  "utf8",
);

describe("Supabase customer migration", () => {
  it("creates each customer-owned table with row level security", () => {
    for (const table of ["profiles", "saved_properties", "viewing_requests"]) {
      expect(migration).toContain(`create table public.${table}`);
      expect(migration).toContain(
        `alter table public.${table} enable row level security`,
      );
    }
  });

  it("scopes policies to authenticated users and auth.uid()", () => {
    expect(migration.match(/to authenticated/g)?.length).toBeGreaterThanOrEqual(
      10,
    );
    expect(
      migration.match(/select auth\.uid\(\)/g)?.length,
    ).toBeGreaterThanOrEqual(10);
    expect(migration).toContain(
      "constraint saved_properties_user_property_key unique",
    );
  });

  it("keeps anonymous users away from private customer tables", () => {
    expect(migration).toContain(
      "revoke all on table public.profiles from anon",
    );
    expect(migration).toContain(
      "revoke all on table public.saved_properties from anon",
    );
    expect(migration).toContain(
      "revoke all on table public.viewing_requests from anon",
    );
  });
});
