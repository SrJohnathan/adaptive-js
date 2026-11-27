import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import {
  loadLanguage,
  loadProjectLanguages,
  resolveLanguageDirectory,
} from "../dist/loader.js";

function createFixture() {
  const rootDir = mkdtempSync(join(tmpdir(), "adaptive-i18n-"));
  const languageDir = join(rootDir, "language");
  mkdirSync(languageDir, { recursive: true });
  return { rootDir, languageDir };
}

function writeJson(filePath: string, value: unknown) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, JSON.stringify(value), "utf8");
}

describe("i18n loader", () => {
  it("loads folders and files with canonical locale names", () => {
    const fixture = createFixture();
    try {
      writeJson(join(fixture.languageDir, "pt_BR", "index.json"), { greeting: "Olá" });
      writeJson(join(fixture.languageDir, "pt_BR", "nav.json"), { title: "Início" });
      writeJson(join(fixture.languageDir, "en.json"), { greeting: "Hello" });

      const messages = loadProjectLanguages({ rootDir: fixture.rootDir });
      assert.deepEqual(Object.keys(messages).sort(), ["en", "pt-br"]);
      assert.equal(messages["pt-br"].greeting, "Olá");
      assert.equal((messages["pt-br"].nav as any).title, "Início");
      assert.equal(loadLanguage("pt-BR", { rootDir: fixture.rootDir }).greeting, "Olá");
    } finally {
      rmSync(fixture.rootDir, { recursive: true, force: true });
    }
  });

  it("rejects traversal and invalid locale paths", () => {
    const fixture = createFixture();
    try {
      assert.throws(
        () => resolveLanguageDirectory(fixture.rootDir, "../outside"),
        /must stay inside/,
      );
      assert.throws(
        () => loadLanguage("../en" as any, { rootDir: fixture.rootDir }),
        /Invalid locale/,
      );
    } finally {
      rmSync(fixture.rootDir, { recursive: true, force: true });
    }
  });

  it("rejects prototype keys in JSON and file paths", () => {
    const fixture = createFixture();
    try {
      writeFileSync(
        join(fixture.languageDir, "en.json"),
        '{"__proto__":{"polluted":true}}',
        "utf8",
      );
      assert.throws(
        () => loadProjectLanguages({ rootDir: fixture.rootDir }),
        /Unsafe message key/,
      );

      rmSync(join(fixture.languageDir, "en.json"));
      writeJson(join(fixture.languageDir, "en", "__proto__.json"), { safe: "value" });
      assert.throws(
        () => loadProjectLanguages({ rootDir: fixture.rootDir }),
        /Unsafe message path segment/,
      );
      assert.equal(({} as any).polluted, undefined);
    } finally {
      rmSync(fixture.rootDir, { recursive: true, force: true });
    }
  });

  it("rejects duplicate canonical locales and conflicting message paths", () => {
    const fixture = createFixture();
    try {
      writeJson(join(fixture.languageDir, "pt_BR", "index.json"), { greeting: "Olá" });
      writeJson(join(fixture.languageDir, "pt-BR.json"), { greeting: "Oi" });
      assert.throws(
        () => loadProjectLanguages({ rootDir: fixture.rootDir }),
        /Duplicate locale/,
      );

      rmSync(join(fixture.languageDir, "pt-BR.json"));
      rmSync(join(fixture.languageDir, "pt_BR"), { recursive: true, force: true });
      writeJson(join(fixture.languageDir, "en", "index.json"), { nav: "Home" });
      writeJson(join(fixture.languageDir, "en", "nav.json"), { title: "Navigation" });
      assert.throws(
        () => loadProjectLanguages({ rootDir: fixture.rootDir }),
        /Conflicting message path/,
      );
    } finally {
      rmSync(fixture.rootDir, { recursive: true, force: true });
    }
  });
});
