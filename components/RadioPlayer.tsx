"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useYouTubePlayer } from "@/lib/useYouTubePlayer";
import { playlists } from "@/lib/tracks";
import { PlayIcon, PauseIcon, PrevIcon, NextIcon } from "./icons";

const CONTAINER_ID = "yt-radio-player";

function formatTime(seconds: number): string {
  if (!seconds || !Number.isFinite(seconds)) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// --- Module-scope subcomponents -------------------------------------------
// Defined here, not inside RadioPlayer, so they keep a stable identity across
// renders. Declared inline they'd remount on every render and the vinyl's
// CSS animation would restart from 0deg on every progress tick.

function Vinyl({
  size,
  playing,
  mountPlayerHere,
}: {
  size: number;
  playing: boolean;
  mountPlayerHere: boolean;
}) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full ring-1 ring-white/15"
      style={{ width: size, height: size }}
    >
      <div
        className="vinyl-spin absolute inset-0"
        data-playing={playing ? "true" : "false"}
      >
        {mountPlayerHere ? (
          <div id={CONTAINER_ID} className="h-full w-full" />
        ) : (
          <div className="h-full w-full bg-dusk" />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-3 w-3 rounded-full bg-black/70 ring-2 ring-white/40" />
      </div>
    </div>
  );
}

function TrackMeta({
  title,
  artist,
  size = "desktop",
}: {
  title: string;
  artist: string;
  size?: "desktop" | "mobile";
}) {
  return (
    <div className="min-w-0 flex-1">
      <p
        className={`truncate font-display text-parchment ${
          size === "desktop" ? "text-[15px] font-semibold" : "text-base font-semibold"
        }`}
      >
        {title}
      </p>
      <p className="truncate text-[12.5px] text-parchment/70">{artist}</p>
    </div>
  );
}

function SeekBar({
  currentTime,
  duration,
  onSeek,
}: {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el || duration <= 0) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      onSeek(ratio * duration);
    },
    [duration, onSeek]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      seekFromClientX(e.clientX);
    },
    [seekFromClientX]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.buttons !== 1) return;
      seekFromClientX(e.clientX);
    },
    [seekFromClientX]
  );

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(currentTime)}
      className="group relative flex h-6 w-full touch-none items-center"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <div className="seek-rail relative h-[3px] w-full overflow-hidden rounded-full">
        <div
          className="h-full rounded-full bg-brass shadow-[0_0_8px_var(--color-glow)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div
        className="absolute h-3 w-3 -translate-x-1/2 rounded-full bg-glow opacity-0 shadow-[0_0_6px_var(--color-glow)] transition-opacity group-hover:opacity-100"
        style={{ left: `${progress * 100}%` }}
      />
    </div>
  );
}

function Transport({
  playing,
  onToggle,
  onPrev,
  onNext,
  compact = false,
}: {
  playing: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  compact?: boolean;
}) {
  const smallBtn =
    "flex items-center justify-center rounded-full text-parchment/80 transition hover:text-parchment";
  return (
    <div className={`flex items-center ${compact ? "gap-5" : "gap-3"}`}>
      <button
        type="button"
        aria-label="Previous track"
        onClick={onPrev}
        className={`${smallBtn} h-11 w-11 min-h-11 min-w-11`}
      >
        <PrevIcon className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={onToggle}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-b from-brass to-ember text-ink shadow-[0_8px_20px_-4px_rgba(201,151,74,0.6)] ring-1 ring-white/25"
      >
        {playing ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="h-6 w-6 translate-x-0.5" />}
      </button>
      <button
        type="button"
        aria-label="Next track"
        onClick={onNext}
        className={`${smallBtn} h-11 w-11 min-h-11 min-w-11`}
      >
        <NextIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

function PlaylistTabs({
  names,
  activeIndex,
  onSelect,
}: {
  names: string[];
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="mb-2 flex justify-center gap-4 sm:justify-start sm:pl-3">
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          onClick={() => onSelect(i)}
          className={`text-[20px] uppercase tracking-wide transition ${
            i === activeIndex ? "text-brass" : "text-parchment/45 hover:text-parchment/70"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

// --- Main component ---------------------------------------------------------

// Tailwind's `sm` breakpoint (640px) — kept in sync with the hidden/sm:flex
// split below so the single live YouTube container always mounts inside
// whichever pill (desktop or mobile) is actually visible. A container that
// mounted inside the CSS-hidden block would inherit display:none and become
// an invisible background player at that breakpoint — the exact pattern the
// brief asked us to avoid.
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

export default function RadioPlayer() {
  const player = useYouTubePlayer(CONTAINER_ID, playlists);
  const isDesktop = useIsDesktop();

  return (
    <div className="relative z-10 w-full max-w-xl px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-0">
      <PlaylistTabs
        names={player.playlists.map((p) => p.name)}
        activeIndex={player.playlistIndex}
        onSelect={player.switchPlaylist}
      />

      {/* DESKTOP — horizontal pill */}
      <div className="glass-panel hidden items-center gap-4 rounded-full p-3 pr-5 sm:flex">
        <Vinyl size={80} playing={player.playing} mountPlayerHere={isDesktop} />
        <div className="flex w-56 flex-col gap-1">
        <TrackMeta title={player.track.title} artist={player.track.artist} />
          <SeekBar
            currentTime={player.currentTime}
            duration={player.duration}
            onSeek={player.seekTo}
          />
          <div className="flex justify-between text-[10.5px] tabular text-parchment/60">
            <span>{formatTime(player.currentTime)}</span>
            <span>{formatTime(player.duration)}</span>
          </div>
        </div>
        <Transport
          playing={player.playing}
          onToggle={player.toggle}
          onPrev={player.prev}
          onNext={player.next}
        />
      </div>

      {/* MOBILE — stacked card */}
      <div className="glass-panel flex flex-col gap-3 rounded-[26px] p-4 sm:hidden">
        <div className="flex items-center gap-3">
          <Vinyl size={64} playing={player.playing} mountPlayerHere={!isDesktop} />
          <TrackMeta title={player.track.title} artist={player.track.artist} size="mobile" />
        </div>
        <SeekBar
          currentTime={player.currentTime}
          duration={player.duration}
          onSeek={player.seekTo}
        />
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] tabular text-parchment/60">
            {formatTime(player.currentTime)} / {formatTime(player.duration)}
          </span>
          <Transport
            playing={player.playing}
            onToggle={player.toggle}
            onPrev={player.prev}
            onNext={player.next}
            compact
          />
          <span className="w-10" />
        </div>
      </div>
    </div>
  );
}
