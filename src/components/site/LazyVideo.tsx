import { useEffect, useRef, useState } from "react";

/**
 * Background / decorative video that does NOT compete with LCP:
 * - Server renders only a poster <img> (instant paint, crawlable, no layout shift).
 * - The real <video> mounts after the element nears the viewport (or after idle
 *   for above-the-fold media) and never loads for users who prefer reduced
 *   motion or have Data Saver enabled.
 */
export function LazyVideo({
  mp4,
  poster,
  alt = "",
  className = "",
  priority = false,
  controlsRef,
  onReady,
}: {
  mp4: string;
  poster: string;
  alt?: string;
  className?: string;
  /** Above-the-fold: poster is the LCP image; video starts after idle. */
  priority?: boolean;
  controlsRef?: React.Ref<HTMLVideoElement>;
  onReady?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as any).connection;
    if (reduce || conn?.saveData) return;

    if (priority) {
      const start = () => setPlay(true);
      const w = window as any;
      const id = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1500);
      return () => (w.cancelIdleCallback ? w.cancelIdleCallback(id) : clearTimeout(id));
    }

    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setPlay(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlay(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [priority]);

  return (
    <div ref={wrapRef} className="absolute inset-0 h-full w-full">
      <img
        src={poster}
        alt={alt}
        aria-hidden={!alt ? true : undefined}
        width={1280}
        height={720}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className={className}
      />
      {play && (
        <video
          ref={controlsRef}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          preload="metadata"
          poster={poster}
          width={1280}
          height={720}
          onLoadedData={onReady}
          className={`absolute inset-0 ${className}`}
        >
          <source src={mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

const CLD = "https://res.cloudinary.com/ki6vfkhw/video/upload";
export const VIDEO = {
  heroMp4: `${CLD}/f_mp4,vc_h264,q_auto:eco,w_1280/v1787692982/herovideo.mp4`,
  heroPoster: `${CLD}/so_0,f_auto,q_auto,w_1280/v1787692982/herovideo.jpg`,
  welcomeMp4: `${CLD}/f_mp4,vc_h264,q_auto:eco,w_720/v1787693256/welcome.mp4`,
  welcomePoster: `${CLD}/so_0,f_auto,q_auto,w_720/v1787693256/welcome.jpg`,
  whyMp4: `${CLD}/f_mp4,vc_h264,q_auto:eco,w_720/v1787693497/whychoose.mp4`,
  whyPoster: `${CLD}/so_0,f_auto,q_auto,w_720/v1787693497/whychoose.jpg`,
};
