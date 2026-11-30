import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function fmt(t: number) {
  if (!Number.isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Full-bleed film player with the reference's hairline seek bar and minimal controls. */
export function VideoPlayer({ src, title }: { src: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  const seek = (clientX: number, el: HTMLElement) => {
    const v = video.current;
    if (!v || !duration) return;
    const r = el.getBoundingClientRect();
    v.currentTime = Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * duration;
  };

  return (
    <div ref={wrap} className="relative h-svh w-full overflow-hidden bg-ink">
      <video
        ref={video}
        src={src}
        autoPlay
        loop
        muted={muted}
        playsInline
        preload="auto"
        aria-label={`${title} film`}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/60 to-transparent px-(--page-padding) pb-6 pt-16 text-paper">
        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek video"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          onClick={(e) => seek(e.clientX, e.currentTarget)}
          onKeyDown={(e) => {
            const v = video.current;
            if (!v) return;
            if (e.key === "ArrowRight") v.currentTime = Math.min(duration, v.currentTime + 5);
            if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
          }}
          className="group cursor-pointer py-2"
        >
          <div className="h-px w-full bg-paper/30 transition-all group-hover:h-[2px]">
            <div className="h-full bg-paper" style={{ width: duration ? `${(time / duration) * 100}%` : "0%" }} />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="p-1 transition-opacity hover:opacity-70">
              {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
            </button>
            <span className="text-xs tabular-nums tracking-wide text-paper/85">
              {fmt(time)} / {fmt(duration)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute video" : "Mute video"} className="p-1 transition-opacity hover:opacity-70">
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else void wrap.current?.requestFullscreen();
              }}
              aria-label={full ? "Exit fullscreen" : "Enter fullscreen"}
              className="p-1 transition-opacity hover:opacity-70"
            >
              {full ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
