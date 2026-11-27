import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  canonicalizeLocale,
  createI18n,
  defineMessages,
  normalizeLocale,
} from "../dist/index.js";

const messages = defineMessages({
  "pt-BR": {
    greeting: "Olá, {name}!",
    nested: { title: "Título" },
  },
  en: {
    greeting: "Hello, {name}!",
    fallbackOnly: "Fallback",
  },
});

describe("i18n messages", () => {
  it("normalizes locale names and dictionary keys consistently", () => {
    assert.equal(canonicalizeLocale("pt_BR"), "pt-br");
    assert.equal(canonicalizeLocale("EN-us"), "en-us");
    assert.equal(canonicalizeLocale("../en"), null);
    assert.equal(normalizeLocale("invalid locale", "pt-br"), "pt-br");

    const { I18nProvider } = createI18n({ locale: "pt-BR", messages });
    const api = I18nProvider({}).props.value!;

    assert.equal(api.locale(), "pt-br");
    assert.equal(api.t("greeting", { name: "Ada" }), "Olá, Ada!");
    assert.equal(api.t("nested.title"), "Título");
  });

  it("updates locale and falls back per missing key", () => {
    const { I18nProvider } = createI18n({ locale: "pt-BR", fallbackLocale: "en", messages });
    const api = I18nProvider({}).props.value!;

    api.setLocale("en");
    assert.equal(api.locale(), "en");
    assert.equal(api.t("greeting", { name: "Ada" }), "Hello, Ada!");
    assert.equal(api.t("fallbackOnly"), "Fallback");

    api.setLocale((previous) => previous === "en" ? "pt-BR" : "en");
    assert.equal(api.locale(), "pt-br");
    assert.equal(api.t("fallbackOnly"), "Fallback");
  });

  it("does not resolve inherited object properties", () => {
    const { I18nProvider } = createI18n({ locale: "en", messages });
    const api = I18nProvider({}).props.value!;
    const params = Object.create({ name: "inherited" });

    assert.equal(api.t("toString"), "toString");
    assert.equal(api.has("toString"), false);
    assert.equal(api.t("greeting", params), "Hello, !");
  });

  it("rejects non-serializable messages and invalid configuration", () => {
    assert.throws(
      () => createI18n({ locale: "en", messages: { en: { bad: () => "bad" } } as any }),
      /Functions are not serializable/,
    );
    assert.throws(
      () => createI18n({ locale: "fr" as any, messages: { en: { hello: "Hello" } } }),
      /not present in messages/,
    );
    assert.throws(
      () => createI18n({ locale: "en", messages: { en: {}, "EN": {} } as any }),
      /Duplicate locale/,
    );
  });

  it("requires a provider in the current boundary", () => {
    const { useI18n: useUnprovidedI18n } = createI18n({ locale: "en", messages });
    assert.throws(() => useUnprovidedI18n(), /same boundary/);
  });
});
