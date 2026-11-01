import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../lib/i18n";

const videoCollections = Object.fromEntries(
  (["product", "factory"] as const).map((kind) => [
    kind,
    Array.from({ length: 6 }, (_, index) => {
      const name = `video-${String(index + 1).padStart(2, "0")}`;
      return { src: `/${kind}-videos/${name}.mp4`, poster: `/${kind}-videos/${name}.jpg` };
    }),
  ]),
) as Record<"product" | "factory", { src: string; poster: string }[]>;

export function ProductVideoCarousel() {
  return <VideoCarousel kind="product" />;
}

export function FactoryVideoCarousel() {
  return <VideoCarousel kind="factory" />;
}

function VideoCarousel({ kind }: { kind: "product" | "factory" }) {
  const videos = videoCollections[kind];
  const { language } = useI18n();
  const zh = language === "zh";
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [failed, setFailed] = useState(false);
  const [downloaded, setDownloaded] = useState<{ index: number; url: string } | null>(null);
  const videoUrl = downloaded?.index === selected ? downloaded.url : undefined;

  const changeVideo = (direction: number) => {
    setDownloaded(null);
    setSelected((current) => (current + direction + videos.length) % videos.length);
    setMuted(true);
    setPausedByUser(false);
    setFailed(false);
  };

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        setVisible(inView);
        if (inView) setHasEntered(true);
      },
      {
        threshold: 0.25,
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;
    const controller = new AbortController();
    let objectUrl: string | undefined;
    void fetch(videos[selected].src, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Video download failed");
        return response.blob();
      })
      .then((blob) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setDownloaded({ index: selected, url: objectUrl });
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [hasEntered, selected, videos]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoUrl && visible && !pausedByUser && !failed) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
    return () => video.pause();
  }, [selected, videoUrl, visible, pausedByUser, failed]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPausedByUser(false);
      void video.play().catch(() => setPlaying(false));
    } else {
      setPausedByUser(true);
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      className="product-videos"
      aria-label={
        kind === "factory"
          ? zh
            ? "工厂视频"
            : "Factory videos"
          : zh
            ? "产品视频"
            : "Product videos"
      }
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          changeVideo(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          changeVideo(1);
        }
      }}
    >
      <div
        className="product-videos-stage"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const touch = event.changedTouches[0];
          touchStart.current = null;
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) changeVideo(dx < 0 ? 1 : -1);
        }}
      >
        <div className="product-video-preview" aria-hidden="true">
          <img src={videos[(selected + videos.length - 1) % videos.length].poster} alt="" />
        </div>
        <div className="product-video-active">
          <video
            key={videos[selected].src}
            ref={videoRef}
            src={videoUrl}
            poster={videos[selected].poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
          {hasEntered && !videoUrl && !failed && (
            <span className="product-video-loading" role="status">
              {zh ? "视频加载中" : "Loading video"}
            </span>
          )}
        </div>
        <div className="product-video-preview" aria-hidden="true">
          <img src={videos[(selected + 1) % videos.length].poster} alt="" />
        </div>
      </div>
      <div className="product-video-controls">
        <button
          type="button"
          onClick={() => changeVideo(-1)}
          aria-label={zh ? "上一个视频" : "Previous video"}
          title={zh ? "上一个视频" : "Previous video"}
        >
          <ChevronLeft />
        </button>
        <span className="product-video-count" aria-live="polite">
          {String(selected + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => changeVideo(1)}
          aria-label={zh ? "下一个视频" : "Next video"}
          title={zh ? "下一个视频" : "Next video"}
        >
          <ChevronRight />
        </button>
        <span className="product-video-divider" />
        <button
          type="button"
          onClick={togglePlayback}
          disabled={failed || !videoUrl}
          aria-label={playing ? (zh ? "暂停视频" : "Pause video") : zh ? "播放视频" : "Play video"}
          title={playing ? (zh ? "暂停" : "Pause") : zh ? "播放" : "Play"}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          disabled={failed}
          aria-label={muted ? (zh ? "开启声音" : "Unmute video") : zh ? "关闭声音" : "Mute video"}
          title={muted ? (zh ? "开启声音" : "Unmute") : zh ? "关闭声音" : "Mute"}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
      </div>
      {failed && (
        <p className="product-video-error" role="alert">
          {zh ? "视频暂时无法播放。" : "This video could not be played."}
        </p>
      )}
    </section>
  );
}
