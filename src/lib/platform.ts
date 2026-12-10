import { headers } from "next/headers";

/**
 * Android phones (not tablets) get the simpler layout. Matches the html[data-android] check in
 * components/ios-glass.tsx. Only call from parts that are already dynamic (they read headers).
 */
export async function isAndroidPhone() {
  const ua = (await headers()).get("user-agent") ?? "";
  return /Android/.test(ua) && /Mobile/.test(ua);
}
