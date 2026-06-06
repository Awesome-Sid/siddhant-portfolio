/**
 * Base path utility for static export deployment.
 * In production (static export), this matches the basePath from next.config.ts.
 * In development, this is empty so local dev works without the prefix.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prepends the deployment base path to an asset URL.
 * Use for all image src and href values referencing files from /public/.
 */
export function asset(path: string): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
