import path from "node:path";
import { describe, expect, it } from "vitest";
import { findI33Violation } from "./naming.ts";
import { listDirs, listFiles, listPackages, read, routeSegmentName, schemaNames } from "./scan.ts";

/**
 * I33 (level 0): there is no currency in the MVP. Fails when a table, column, type, route segment or API route
 * name is, word by word, wallet, shop, store, product, order, purchase, coin or seed_balance.
 */
describe("I33: schema and route names", () => {
  it("no route segment under apps/web/app (api/ included) uses a currency term", () => {
    const violations = listDirs("apps/web/app").flatMap((dir) => {
      const segment = routeSegmentName(path.basename(dir));
      const term = segment ? findI33Violation(segment) : null;
      return term ? [`${dir} -> ${term}`] : [];
    });
    expect(violations).toEqual([]);
  });

  it("no table, column or type in packages/*/src/infra or in migrations uses a currency term", () => {
    const files = [
      ...listPackages().flatMap((pkg) => listFiles(path.join(pkg, "src/infra"), /\.(ts|sql)$/)),
      ...listFiles("packages/db/migrations", /\.sql$/),
      ...listFiles("packages/db", /^roles\.sql$/),
    ];
    expect(files.length).toBeGreaterThanOrEqual(5);
    const violations = files.flatMap((file) =>
      schemaNames(file, read(file)).flatMap((name) => {
        const term = findI33Violation(name);
        return term ? [`${file}: ${name} -> ${term}`] : [];
      }),
    );
    expect(violations).toEqual([]);
  });

  it("the extractor finds forbidden tables and columns in sample schemas", () => {
    const drizzle = 'export const t = pgTable("order_item", { sortOrder: integer("sort_order"), position: integer("position") });';
    expect(schemaNames("x.ts", drizzle).map(findI33Violation).filter(Boolean)).toEqual(["order", "order", "order"]);
    const sql = "CREATE TABLE economy.wallet (\n  id uuid PRIMARY KEY,\n  seed_balance integer NOT NULL\n);";
    expect(schemaNames("x.sql", sql).map(findI33Violation).filter(Boolean)).toEqual(["wallet", "seed_balance"]);
  });

  it("the segment extractor ignores App Router syntax", () => {
    expect(routeSegmentName("(learn)")).toBe("learn");
    expect(routeSegmentName("[...all]")).toBe("all");
    expect(routeSegmentName("_components")).toBeNull();
    expect(findI33Violation(routeSegmentName("[orderId]")!)).toBe("order");
  });
});
