import assert from "node:assert/strict";
import test from "node:test";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { capsuleParams, decodeCapsule, encodeCapsule, supportsRawDeflate, supportsRawInflate } from "../src/capsule-codec.ts";

const capsule = {
  audio: "https://example.com/music/our-song.mp3?name=a&quality=high",
  image: "https://example.com/images/our-song.jpg",
  title: "Canción 🎵",
  author: "",
  dedication: "Para ti ❤️ + todos los momentos que hemos compartido juntos.",
};

test("round-trips Unicode, URL characters and empty fields with raw deflate", async () => {
  assert.equal(supportsRawDeflate(), true);
  const encoded = await encodeCapsule(capsule);
  assert.match(encoded, /^[A-Za-z0-9_-]+$/);
  assert.deepEqual(await decodeCapsule(encoded), capsule);
  const query = inflateRawSync(Buffer.from(encoded, "base64url")).toString("utf8");
  assert.equal(query, capsuleParams(capsule).toString());
  assert.deepEqual([...new URLSearchParams(query).keys()], ["a", "i", "t", "d"]);
});

test("decodes raw deflate produced by Node zlib", async () => {
  const encoded = deflateRawSync(Buffer.from(capsuleParams(capsule).toString())).toString("base64url");
  assert.deepEqual(await decodeCapsule(encoded), capsule);
});

test("detects unsupported raw compression and decompression", () => {
  const compression = globalThis.CompressionStream;
  const decompression = globalThis.DecompressionStream;
  try {
    globalThis.CompressionStream = undefined;
    assert.equal(supportsRawDeflate(), false);
    assert.equal(supportsRawInflate(), true);
    globalThis.DecompressionStream = undefined;
    assert.equal(supportsRawInflate(), false);
  } finally {
    globalThis.CompressionStream = compression;
    globalThis.DecompressionStream = decompression;
  }
});

test("compression shortens a representative link with short keys", async () => {
  const plain = new URLSearchParams({ lang: "es", ...capsule }).toString();
  const short = capsuleParams(capsule);
  short.set("lang", "es");
  const compact = new URLSearchParams({ lang: "es", c: await encodeCapsule(capsule) }).toString();
  assert.ok(short.toString().length < plain.length);
  assert.ok(compact.length < short.toString().length, `${compact.length} is not shorter than ${short.toString().length}`);
});

test("rejects malformed or unexpected compressed data", async () => {
  const compress = (value) => deflateRawSync(Buffer.from(value)).toString("base64url");
  for (const encoded of ["", "!", "a", "not-valid", compress(""), compress("unknown=value"), compress("a=1&a=2"), compress("a=")]) {
    await assert.rejects(decodeCapsule(encoded));
  }
});
