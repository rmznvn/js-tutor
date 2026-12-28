"use strict";

const base = { welcome: "Welcome", checkout: "Checkout", help: "Help" };
const translations = {
  es: { welcome: "Hola", checkout: " ", help: "Ayuda", obsolete: "Old" },
  fr: { welcome: "Bienvenue", help: null },
};

function auditLocale(source, locale = {}) {
  // The base dictionary determines required keys. Ignore extras in the locale.
  const entries = Object.entries(source);
  const missing = [];
  const resolved = {};

  for (const [key, fallback] of entries) {
    // A valid translation is a non-blank string; trim removes outer whitespace.
    const value = Object.hasOwn(locale, key) ? locale[key] : undefined;
    if (typeof value === "string" && value.trim() !== "") {
      resolved[key] = value.trim();
    } else {
      missing.push(key);
      // Keep the key usable in the UI while recording the translation gap.
      resolved[key] = fallback;
    }
  }

  // With no required keys the locale is complete by definition; avoid 0/0.
  const coverage = entries.length
    ? Math.round((entries.length - missing.length) / entries.length * 100)
    : 100;

  return { missing, resolved, coverage };
}

// Each locale gets its own fresh result; source dictionaries remain unchanged.
const report = Object.entries(translations).map(([locale, dictionary]) => ({
  locale,
  ...auditLocale(base, dictionary),
}));

console.log(report);
