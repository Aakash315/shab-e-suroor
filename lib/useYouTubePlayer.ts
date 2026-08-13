"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Playlist } from "./tracks";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

let apiLoadPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (apiLoadPromise) return apiLoadPromise;
  apiLoadPromise = new Promise((resolve) => {
    if (typeof window === "undefined") return;
    if (window.YT && window.YT.Player) {
      resolve();
      return;
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiLoadPromise;
}

export function useYouTubePlayer(
  containerId: string,
  playlists: Playlist[],
  initialPlaylistIndex = 0
) {
  const [playlistIndex, setPlaylistIndex] = useState(initialPlaylistIndex);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);

  const playerRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);

  const playlist = playlists[playlistIndex];
  const track = playlist.tracks[trackIndex];

  // The player is created once on mount, so its YouTube event handlers close
  // over whatever `next`/`track` were at that time. Refs let those handlers
  // always read the latest values instead of a stale first-render closure.
  const trackRef = useRef(track);
  trackRef.current = track;

  const tick = useCallback(() => {
    const p = playerRef.current;
    if (p && typeof p.getCurrentTime === "function") {
      setCurrentTime(p.getCurrentTime() || 0);
      setDuration(p.getDuration() || 0);
    }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const goToTrack = useCallback(
    (nextIndex: number) => {
      const count = playlists[playlistIndex].tracks.length;
      const wrapped = (nextIndex + count) % count;
      setTrackIndex(wrapped);
      const nextTrack = playlists[playlistIndex].tracks[wrapped];
      const p = playerRef.current;
      if (p && nextTrack.videoId && typeof p.loadVideoById === "function") {
        p.loadVideoById(nextTrack.videoId);
      }
    },
    [playlistIndex, playlists]
  );

  const next = useCallback(() => goToTrack(trackIndex + 1), [goToTrack, trackIndex]);
  const prev = useCallback(() => goToTrack(trackIndex - 1), [goToTrack, trackIndex]);

  const nextRef = useRef(next);
  nextRef.current = next;

  const switchPlaylist = useCallback(
    (index: number) => {
      setPlaylistIndex(index);
      setTrackIndex(0);
      const firstTrack = playlists[index].tracks[0];
      const p = playerRef.current;
      if (p && firstTrack.videoId && typeof p.loadVideoById === "function") {
        p.loadVideoById(firstTrack.videoId);
      }
    },
    [playlists]
  );

  const toggle = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) {
      p.pauseVideo();
    } else {
      p.playVideo();
    }
  }, [playing]);

  const seekTo = useCallback((seconds: number) => {
    const p = playerRef.current;
    if (p && typeof p.seekTo === "function") {
      p.seekTo(seconds, true);
      setCurrentTime(seconds);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled) return;
      playerRef.current = new window.YT.Player(containerId, {
        videoId: track.videoId || undefined,
        playerVars: {
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            setReady(true);
            rafRef.current = requestAnimationFrame(tick);
          },
          onStateChange: (event: any) => {
            const YT = window.YT;
            if (event.data === YT.PlayerState.PLAYING) setPlaying(true);
            if (event.data === YT.PlayerState.PAUSED) setPlaying(false);
            if (event.data === YT.PlayerState.ENDED) {
              setPlaying(false);
              nextRef.current();
            }
          },
          onError: (event: any) => {
            // Video was removed or had embedding disabled after we shipped.
            // Skip forward automatically instead of stalling the player.
            if (typeof window !== "undefined" && (window as any).plausible) {
              (window as any).plausible("player_error", {
                props: { code: event.data, videoId: trackRef.current.videoId },
              });
            }
            console.warn("YouTube playback error", {
              code: event.data,
              videoId: trackRef.current.videoId,
            });
            nextRef.current();
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
    // Intentionally created once on mount; track changes go through loadVideoById.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerId]);

  return {
    playlist,
    track,
    playlists,
    playlistIndex,
    playing,
    currentTime,
    duration,
    ready,
    toggle,
    next,
    prev,
    seekTo,
    switchPlaylist,
  };
}
