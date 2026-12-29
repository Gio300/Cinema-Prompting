#!/usr/bin/env node
// Zero-dependency one-word lookup for Cinema Prompting.
// Usage: node scripts/lookup.mjs <word> [--json]

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const rawQuery = args.filter(a => !a.startsWith("--")).join(" ").trim();

if (!rawQuery) {
  console.error("Usage: node scripts/lookup.mjs <word> [--json]");
  process.exit(1);
}

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const kwData = JSON.parse(readFileSync(join(root, "keywords.json"), "utf8"));
const catalog = JSON.parse(readFileSync(join(root, "catalog.json"), "utf8"));

const norm = rawQuery.toLowerCase().replace(/[^a-z0-9]/g, "");

function emit(result) {
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (result.matchType === "none") {
    console.log(`No match for "${rawQuery}". Try browsing KEYWORDS.md or INDEX.md.`);
    process.exitCode = 2;
    return;
  }
  console.log(`Word: ${result.word} (${result.matchType})`);
  if (result.interpretation) console.log(`Interpretation: ${result.interpretation}`);
  if (result.synonyms?.length) console.log(`Synonyms: ${result.synonyms.join(", ")}`);
  console.log("Open:");
  for (const p of result.prompts) {
    console.log(`  - ${p.file}${p.anchor || ""}  [${p.branch || "main"}]`);
  }
}

// 1. Exact keyword match
if (kwData.keywords[norm]) {
  emit({ query: rawQuery, word: norm, matchType: "exact", ...kwData.keywords[norm] });
  process.exit(0);
}

// 2. Alias match
if (kwData.aliases[norm] && kwData.keywords[kwData.aliases[norm]]) {
  const canonical = kwData.aliases[norm];
  emit({ query: rawQuery, word: canonical, matchType: `alias(${norm})`, ...kwData.keywords[canonical] });
  process.exit(0);
}

// 3. Partial match in keywords or aliases
const partialKey = Object.keys(kwData.keywords).find(k => k.includes(norm) || norm.includes(k));
if (partialKey) {
  emit({ query: rawQuery, word: partialKey, matchType: "partial", ...kwData.keywords[partialKey] });
  process.exit(0);
}
const partialAlias = Object.keys(kwData.aliases).find(a => a.includes(norm) || norm.includes(a));
if (partialAlias) {
  const canonical = kwData.aliases[partialAlias];
  emit({ query: rawQuery, word: canonical, matchType: `partial-alias(${partialAlias})`, ...kwData.keywords[canonical] });
  process.exit(0);
}

// 4. Fallback to catalog.json
const qLower = rawQuery.toLowerCase();
const catHits = (catalog.items || []).filter(item => {
  const hay = [
    item.id,
    item.title,
    item.category,
    ...(item.tags || []),
    ...(item.keywords || [])
  ].join(" ").toLowerCase();
  return hay.includes(qLower) || hay.replace(/[^a-z0-9]/g, "").includes(norm);
});

if (catHits.length) {
  emit({
    query: rawQuery,
    word: rawQuery,
    matchType: "catalog-fallback",
    interpretation: `Matched ${catHits.length} file(s) in catalog.json for "${rawQuery}".`,
    synonyms: [],
    prompts: catHits.map(i => ({ file: i.path, anchor: "", branch: (i.branches || ["main"])[0] }))
  });
  process.exit(0);
}

emit({ query: rawQuery, word: rawQuery, matchType: "none", prompts: [] });
