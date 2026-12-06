import assert from "node:assert/strict";
import test from "node:test";
import { hasAnyParam, parseHash, readParams, setHashParams } from "../src/location-hash.ts";

test("parseHash reads fragments with or without the leading hash", () => {
  assert.deepEqual([...parseHash("#c=abc&lang=es")], [["c", "abc"], ["lang", "es"]]);
  assert.deepEqual([...parseHash("c=abc&lang=es")], [["c", "abc"], ["lang", "es"]]);
  assert.deepEqual([...parseHash("")], []);
  assert.deepEqual([...parseHash("#")], []);
});

test("parseHash decodes encoded values and keeps base64url intact", () => {
  const params = parseHash("#d=hola+mundo%21&c=AbC-_123");
  assert.equal(params.get("d"), "hola mundo!");
  assert.equal(params.get("c"), "AbC-_123");
});

test("readParams prefers capsule data in the hash", () => {
  const params = readParams({ search: "?c=old&lang=de", hash: "#c=new&lang=es" }, ["c", "lang"]);
  assert.equal(params.get("c"), "new");
  assert.equal(params.get("lang"), "es");
});

test("readParams falls back to query when the hash has no capsule keys", () => {
  const params = readParams({ search: "?c=old&lang=de", hash: "#main-content" }, ["c", "lang"]);
  assert.equal(params.get("c"), "old");
  assert.equal(params.get("lang"), "de");
});

test("readParams returns empty params when neither source has capsule keys", () => {
  const params = readParams({ search: "", hash: "#main-content" }, ["c", "lang"]);
  assert.equal(params.toString(), "");
});

test("setHashParams builds a URL with encoded fragment parameters", () => {
  const params = new URLSearchParams({ c: "AbC-_123", lang: "es" });
  const url = setHashParams(new URL("https://clara-jr.github.io/echonotes/"), params);
  assert.equal(url.toString(), "https://clara-jr.github.io/echonotes/#c=AbC-_123&lang=es");
  assert.equal(url.search, "");
});

test("hasAnyParam detects relevant keys", () => {
  const params = new URLSearchParams("title=Song");
  assert.equal(hasAnyParam(params, ["c", "title"]), true);
  assert.equal(hasAnyParam(params, ["c", "lang"]), false);
});
