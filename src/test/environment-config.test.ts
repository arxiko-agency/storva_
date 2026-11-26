// @vitest-environment node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("environment safety", () => {
  it("excludes real environment files from source archives, including nested files", () => {
    for (const path of [".env", ".env.production", "src/.env", "src/.env.local"]) {
      const output = execFileSync("git", ["check-attr", "export-ignore", "--", path], {
        encoding: "utf8",
      });
      expect(output.trim()).toBe(`${path}: export-ignore: set`);
    }
  });

  it("keeps placeholder examples in source archives", () => {
    for (const path of [".env.example", "src/.env.example"]) {
      const output = execFileSync("git", ["check-attr", "export-ignore", "--", path], {
        encoding: "utf8",
      });
      expect(output.trim()).toBe(`${path}: export-ignore: unset`);
    }
  });

  it("contains only empty or explicit placeholder values in the example", () => {
    const assignments = readFileSync(".env.example", "utf8")
      .split("\n")
      .filter((line) => line.includes("=") && !line.trimStart().startsWith("#"));
    expect(assignments.length).toBeGreaterThan(0);
    for (const line of assignments) {
      const value = line.slice(line.indexOf("=") + 1);
      expect(
        value === "" ||
          /^YOUR_[A-Z_]+$/.test(value) ||
          value === "https://YOUR_PROJECT.lovable.cloud",
      ).toBe(true);
    }
  });
});
