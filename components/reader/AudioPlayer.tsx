"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Headphones, Play, Pause, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type BackgroundMode } from "@/components/reader/ReaderSettings";

interface AudioPlayerProps {
  audioUrl: string;
  backgroundMode: BackgroundMode;
  isDistractionFree: boolean;
}

const getHeaderButtonStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return "text-[#5C4B37] hover:text-[#3D3225] hover:bg-[#E5DFD3]";
    case "dark":
      return "text-[#E5E5E5] hover:text-white hover:bg-[#333]";
    default:
      return "text-[#353432] hover:text-[#1A1A1A] hover:bg-[#F5F5F5]";
  }
};

const getMiniBarStyles = (mode: BackgroundMode) => {
  switch (mode) {
    case "sepia":
      return {
        bg: "bg-[#F5F1E8]/95 border-[#E5DFD3]",
        text: "text-[#5C4B37]",
        muted: "text-[#8B7B68]",
        track: "bg-[#D5CFC3]",
        bar: "bg-[#B8A88A]",
        hover: "hover:bg-[#E5DFD3]",
      };
    case "dark":
      return {
        bg: "bg-[#252525]/95 border-[#444]",
        text: "text-[#E5E5E5]",
        muted: "text-[#999]",
        track: "bg-[#444]",
        bar: "bg-[#F6DB3C]",
        hover: "hover:bg-[#333]",
      };
    default:
      return {
        bg: "bg-white/95 border-[#E5E5E5]",
        text: "text-[#353432]",
        muted: "text-[#999]",
        track: "bg-[#E5E5E5]",
        bar: "bg-[#00438C]",
        hover: "hover:bg-[#F5F5F5]",
      };
  }
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioPlayerButton({
  audioUrl,
  backgroundMode,
  onPlay,
  isPlaying,
}: {
  audioUrl: string;
  backgroundMode: BackgroundMode;
  onPlay: () => void;
  isPlaying: boolean;
}) {
  return (
    <Button
      variant="ghost"
      onClick={onPlay}
      className={cn(
        "h-11 min-h-[44px] px-3 gap-1.5",
        getHeaderButtonStyles(backgroundMode),
      )}
      aria-label={isPlaying ? "暫停有聲書" : "播放有聲書"}
    >
      {isPlaying ? (
        <Pause className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Headphones className="h-5 w-5" aria-hidden="true" />
      )}
      <span className="text-sm font-medium hidden xl:inline">
        {isPlaying ? "暫停" : "有聲書"}
      </span>
    </Button>
  );
}

export function AudioMiniBar({
  title,
  backgroundMode,
  isDistractionFree,
  audioRef,
  isPlaying,
  onTogglePlay,
  onStop,
}: {
  title: string;
  backgroundMode: BackgroundMode;
  isDistractionFree: boolean;
  audioRef: React.RefObject<HTMLAudioElement>;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStop: () => void;
}) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const barRef = useRef<HTMLDivElement>(null);

  // Auto-hide in distraction-free mode
  useEffect(() => {
    if (!isDistractionFree) {
      setIsVisible(true);
      return;
    }

    const showBar = () => {
      setIsVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => setIsVisible(false), 3000);
    };

    showBar();
    window.addEventListener("mousemove", showBar);
    window.addEventListener("touchstart", showBar);

    return () => {
      window.removeEventListener("mousemove", showBar);
      window.removeEventListener("touchstart", showBar);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [isDistractionFree]);

  // Track audio time
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onEnded = () => onStop();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("durationchange", onLoaded);
    audio.addEventListener("ended", onEnded);

    // Set initial duration if already loaded
    if (audio.duration) setDuration(audio.duration);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("durationchange", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, [audioRef, onStop]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
  };

  const styles = getMiniBarStyles(backgroundMode);

  return (
    <div
      ref={barRef}
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-sm transition-all duration-300 print:hidden",
        styles.bg,
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      )}
    >
      {/* Progress track (clickable) */}
      <div
        className={cn("h-1 w-full cursor-pointer", styles.track)}
        onClick={handleSeek}
        role="slider"
        aria-label="播放進度"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className={cn("h-full transition-[width] duration-150", styles.bar)}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="h-12 flex items-center justify-between px-3 gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onTogglePlay}
            className={cn("h-9 w-9", styles.text, styles.hover)}
            aria-label={isPlaying ? "暫停" : "播放"}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <span className={cn("text-xs tabular-nums", styles.muted)}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className={cn("text-xs font-medium hidden sm:inline truncate max-w-[120px] md:max-w-[200px]", styles.text)}>
            {title}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onStop}
            className={cn("h-9 w-9", styles.text, styles.hover)}
            aria-label="停止播放"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function useAudioPlayer(audioUrl?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Create audio element
  useEffect(() => {
    if (!audioUrl) return;
    const audio = new Audio(audioUrl);
    audio.preload = "metadata";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [audioUrl]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => {
        setIsPlaying(true);
        setIsActive(true);
      }).catch(console.error);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
    setIsActive(false);
  }, []);

  return { audioRef, isPlaying, isActive, togglePlay, stop };
}
