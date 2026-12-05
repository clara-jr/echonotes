export const fields = ["audio", "image", "title", "author", "dedication"] as const;
export type Field = (typeof fields)[number];
export type Capsule = Record<Field, string>;

export const shortKeys: Record<Field, string> = {
  audio: "a",
  image: "i",
  title: "t",
  author: "r",
  dedication: "d",
};

export function capsuleParams(values: Capsule): URLSearchParams {
  const params = new URLSearchParams();
  for (const field of fields) {
    const value = values[field].trim();
    if (value) params.set(shortKeys[field], value);
  }
  return params;
}

export function supportsRawInflate(): boolean {
  if (typeof DecompressionStream === "undefined") return false;
  try {
    new DecompressionStream("deflate-raw");
    return true;
  } catch (error) {
    if (error instanceof TypeError) return false;
    throw error;
  }
}

export function supportsRawDeflate(): boolean {
  if (typeof CompressionStream === "undefined" || !supportsRawInflate()) return false;
  try {
    new CompressionStream("deflate-raw");
    return true;
  } catch (error) {
    if (error instanceof TypeError) return false;
    throw error;
  }
}

export async function encodeCapsule(values: Capsule): Promise<string> {
  const data = capsuleParams(values).toString();
  const stream = new Blob([data]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

export async function decodeCapsule(encoded: string): Promise<Capsule> {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length % 4 === 1) {
    throw new Error("Invalid compressed capsule");
  }
  const binary = atob(encoded.replaceAll("-", "+").replaceAll("_", "/"));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  const data = await new Response(stream).text();
  const params = new URLSearchParams(data);
  const keys = new Set(Object.values(shortKeys));
  if (![...params].length || [...params].some(([key]) => !keys.has(key) || params.getAll(key).length !== 1)) {
    throw new Error("Invalid capsule data");
  }
  const result: Capsule = { audio: "", image: "", title: "", author: "", dedication: "" };
  for (const field of fields) result[field] = (params.get(shortKeys[field]) ?? "").trim();
  if (!fields.some((field) => result[field])) throw new Error("Invalid capsule data");
  return result;
}
