/**
 * Where to send someone after sign-in: only a path on this site. Rejects "//host" and "/\host"
 * (browsers and new URL() treat a backslash like a slash) and control characters.
 */
export function safeNext(raw: string | null | undefined) {
  return raw && raw.startsWith("/") && !raw.startsWith("//") && !/[\\\u0000-\u001f]/.test(raw) ? raw : "/";
}
