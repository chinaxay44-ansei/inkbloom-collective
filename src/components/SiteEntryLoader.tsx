import { useCallback, useEffect, useRef, useState } from "react";

import {
  shouldDismissSiteEntryLoader,
  shouldMuteSiteEntryLoaderLoop,
  SITE_ENTRY_LOADER_SESSION_KEY,
  SITE_ENTRY_LOADER_VIDEO_SRC,
} from "../lib/siteEntryLoader";
import { useCopy } from "../lib/i18n";

type SiteEntryLoaderProps = {
  onExitComplete: () => void;
  onRevealContent: () => void;
};

export function SiteEntryLoader({ onExitComplete, onRevealContent }: SiteEntryLoaderProps) {
  const copy = useCopy();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const exitStartedRef = useRef(false);
  const autoplayAudioBlockedRef = useRef(false);
  const [appReady, setAppReady] = useState(false);
  const [completedLoops, setCompletedLoops] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const markReady = () => setAppReady(true);

    if (document.readyState === "complete") {
      markReady();
      return;
    }

    window.addEventListener("load", markReady, { once: true });
    return () => window.removeEventListener("load", markReady);
  }, []);

  const requestVideoPlayback = useCallback(
    async ({ restart = false } = {}) => {
      if (exiting || shouldDismissSiteEntryLoader({ appReady, completedLoops })) return;

      const video = videoRef.current;
      if (!video) return;

      const nextMuted =
        autoplayAudioBlockedRef.current || shouldMuteSiteEntryLoaderLoop(completedLoops);
      video.muted = nextMuted;
      video.volume = nextMuted ? 0 : 1;
      setMuted(nextMuted);

      if (restart) {
        try {
          video.currentTime = 0;
        } catch {
          // Some browsers reject currentTime changes until metadata is ready.
        }
      }

      try {
        await video.play();
      } catch {
        autoplayAudioBlockedRef.current = true;
        video.muted = true;
        video.volume = 0;
        setMuted(true);

        try {
          await video.play();
        } catch {
          // If autoplay is fully blocked, the retry loop below keeps the white loader in place.
        }
      }
    },
    [appReady, completedLoops, exiting],
  );

  useEffect(() => {
    void requestVideoPlayback({ restart: completedLoops > 0 });
  }, [completedLoops, requestVideoPlayback]);

  useEffect(() => {
    if (exiting || shouldDismissSiteEntryLoader({ appReady, completedLoops })) return;
    const video = videoRef.current;
    if (!video) return;

    const retryTimer = window.setInterval(() => {
      if (video.paused && !video.ended) {
        void requestVideoPlayback();
      }
    }, 700);

    return () => window.clearInterval(retryTimer);
  }, [appReady, completedLoops, exiting, requestVideoPlayback]);

  useEffect(() => {
    if (exitStartedRef.current || !shouldDismissSiteEntryLoader({ appReady, completedLoops })) {
      return;
    }

    exitStartedRef.current = true;
    setExiting(true);

    try {
      window.sessionStorage.setItem(SITE_ENTRY_LOADER_SESSION_KEY, "1");
    } catch {
      // Private browsing or strict storage settings can block sessionStorage.
    }

    onRevealContent();
    const exitTimer = window.setTimeout(onExitComplete, 1000);
    return () => window.clearTimeout(exitTimer);
  }, [appReady, completedLoops, onExitComplete, onRevealContent]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
      role="status"
      aria-label={copy.loader.aria}
      aria-live="polite"
    >
      <video
        ref={videoRef}
        src={SITE_ENTRY_LOADER_VIDEO_SRC}
        className="h-full w-full object-contain"
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onCanPlay={() => void requestVideoPlayback()}
        onEnded={() => setCompletedLoops((current) => current + 1)}
      />
    </div>
  );
}
