import { config } from "@/lib/config";

function parseOrigin(value: string | null): string | null {
  if (!value) {
    return null;
  }

  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function verifyOriginHeaders(headers: Headers, siteUrl: string = config.siteUrl): boolean {
  const allowedOrigin = parseOrigin(siteUrl);

  if (!allowedOrigin) {
    return false;
  }

  const secFetchSite = headers.get("sec-fetch-site");

  if (secFetchSite !== null) {
    return secFetchSite.toLowerCase() === "same-origin";
  }

  const origin = parseOrigin(headers.get("origin"));

  if (origin !== null) {
    return origin === allowedOrigin;
  }

  const referer = parseOrigin(headers.get("referer"));

  if (referer !== null) {
    return referer === allowedOrigin;
  }

  return false;
}

export function verifyOrigin(
  request: { headers: Headers },
  siteUrl: string = config.siteUrl,
): boolean {
  return verifyOriginHeaders(request.headers, siteUrl);
}
