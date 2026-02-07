"use client";

import { useEffect, useMemo, useRef, useState } from "react";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function extractVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    // youtu.be/<id>
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.replace("/", "") || null;
    }
    // youtube.com/watch?v=<id>
    const v = u.searchParams.get("v");
    if (v) return v;
    // fallback: last path segment
    const parts = u.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] ?? null;
  } catch {
    // fallback for plain id
    if (url && url.length >= 8 && url.length <= 20 && /^[a-zA-Z0-9_-]+$/.test(url)) return url;
    return null;
  }
}

export default function YouTubeBackground({
  videoUrl,
}: {
  videoUrl: string;
}) {
  const videoId = useMemo(() => extractVideoId(videoUrl) ?? "PUGdsDAsBGM", [videoUrl]);
  const playerRef = useRef<any>(null);
  const containerId = useMemo(() => `yt-bg-${videoId}`, [videoId]);
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const ensureApi = async () => {
      // If already loaded, just init.
      if (window.YT && window.YT.Player) return;

      // If script tag exists, wait for readiness
      const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
      if (!existing) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }

      await new Promise<void>((resolve) => {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          prev?.();
          resolve();
        };
        // If it was loaded between checks
        const t = setInterval(() => {
          if (window.YT && window.YT.Player) {
            clearInterval(t);
            resolve();
          }
        }, 50);
        setTimeout(() => {
          clearInterval(t);
          resolve();
        }, 6000);
      });
    };

    const initPlayer = async () => {
      await ensureApi();
      if (cancelled) return;
      if (!(window.YT && window.YT.Player)) return;

      // Destroy old player if any
      try {
        playerRef.current?.destroy?.();
      } catch {}

      playerRef.current = new window.YT.Player(containerId, {
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          loop: 1,
          playlist: videoId,
          // Note: actual autoplay on most browsers requires mute
          mute: 1,
        },
        events: {
          onReady: (e: any) => {
            try {
              e.target.mute();
              e.target.playVideo();
            } catch {}
            if (!cancelled) {
              setIsReady(true);
              setIsMuted(true);
            }
          },
          onStateChange: (e: any) => {
            // If ended for some reason, loop again
            if (e?.data === window.YT?.PlayerState?.ENDED) {
              try {
                e.target.playVideo();
              } catch {}
            }
          },
        },
      });
    };

    initPlayer();

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch {}
    };
  }, [containerId, videoId]);

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) {
      setIsMuted((v) => !v);
      return;
    }
    try {
      if (isMuted) {
        p.unMute();
        setIsMuted(false);
      } else {
        p.mute();
        setIsMuted(true);
      }
    } catch {
      setIsMuted((v) => !v);
    }
  };

  const openFullVideo = () => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank", "noreferrer");
  };

  return (
    <div className="absolute inset-0 -z-10">
      {/* video layer */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[120vh] w-[120vw] -translate-x-1/2 -translate-y-1/2">
          <div id={containerId} className="h-full w-full" />
        </div>
        {/* subtle blur to reduce compression artifacts */}
        <div className="pointer-events-none absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
      </div>

      {/* controls */}
      <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={openFullVideo}
          className="group pointer-events-auto grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
          aria-label="전체 영상 보기"
          title="전체 영상 보기"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="opacity-80 group-hover:opacity-100">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M10.2 8.9v6.2c0 .7.8 1.1 1.4.8l5-3.1c.6-.4.6-1.2 0-1.6l-5-3.1c-.6-.3-1.4.1-1.4.8Z" fill="currentColor" opacity="0.9"/>
          </svg>
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="group pointer-events-auto grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
          aria-label={isMuted ? "음소거 해제" : "음소거"}
          title={isMuted ? "음소거 해제" : "음소거"}
        >
          {isMuted ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="opacity-70 group-hover:opacity-100">
              <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="opacity-70 group-hover:opacity-100">
              <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              <path d="M15.5 9.5a4.5 4.5 0 0 1 0 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M17.8 7.2a8 8 0 0 1 0 9.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.8"/>
            </svg>
          )}
        </button>
      </div>

      {/* loading hint */}
      {!isReady && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="rounded-2xl bg-black/50 px-4 py-2 text-xs text-white/80 ring-1 ring-white/10 backdrop-blur">
            Loading video…
          </div>
        </div>
      )}
    </div>
  );
}
