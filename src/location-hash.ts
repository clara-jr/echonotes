export interface HashLocation {
  search: string;
  hash: string;
}

export function parseHash(hash: string): URLSearchParams {
  return new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
}

export function hasAnyParam(params: URLSearchParams, keys: readonly string[]): boolean {
  return keys.some((key) => params.has(key));
}

export function readParams(location: HashLocation, keys: readonly string[]): URLSearchParams {
  const hashParams = parseHash(location.hash);
  if (hasAnyParam(hashParams, keys)) return hashParams;
  const searchParams = new URLSearchParams(location.search);
  if (hasAnyParam(searchParams, keys)) return searchParams;
  return new URLSearchParams();
}

export function setHashParams(url: URL, params: URLSearchParams): URL {
  url.hash = params.toString();
  return url;
}
