const DEFAULT_SITE_URL = "https://www.dreamcolourprint.com";

function normalizeSiteUrl(value: string | undefined) {
  const trimmed = value?.trim().replace(/\/+$/, "");
  return trimmed || DEFAULT_SITE_URL;
}

export function siteUrl() {
  return normalizeSiteUrl(import.meta.env.VITE_SITE_URL);
}

export function absoluteUrl(path = "/", origin = siteUrl()) {
  const normalizedOrigin = normalizeSiteUrl(origin);
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export function requestSiteUrl(request: Request | undefined) {
  const configuredUrl = import.meta.env.VITE_SITE_URL?.trim();
  if (configuredUrl) return normalizeSiteUrl(configuredUrl);

  if (request) {
    try {
      return new URL(request.url).origin;
    } catch {
      return DEFAULT_SITE_URL;
    }
  }

  return DEFAULT_SITE_URL;
}
