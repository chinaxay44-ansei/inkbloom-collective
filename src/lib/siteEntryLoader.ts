export const SITE_ENTRY_LOADER_SESSION_KEY = "dc-entry-loader-seen";
export const SITE_ENTRY_LOADER_VIDEO_SRC = "/entry-loader/first-visit.mp4";

export function shouldShowSiteEntryLoader(sessionValue: string | null | undefined) {
  return sessionValue !== "1";
}

export function shouldForceSiteEntryLoader(search: string) {
  const params = new URLSearchParams(search);
  const value = params.get("entryLoader");
  return value === "1" || value === "true";
}

export function shouldDismissSiteEntryLoader({
  appReady,
  completedLoops,
}: {
  appReady: boolean;
  completedLoops: number;
}) {
  return appReady && completedLoops >= 1;
}

export function shouldMuteSiteEntryLoaderLoop(completedLoops: number) {
  return completedLoops > 0;
}
