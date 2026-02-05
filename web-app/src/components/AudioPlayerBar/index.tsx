/**
 * 音频播放条 - AGENTS：播放/暂停/停止仅图标，进度条声波样式可拖拽
 */
import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Square } from 'lucide-react';

interface AudioPlayerBarProps {
  src: string | null;
  disabled?: boolean;
}

/* 声波样式：竖条数量及固定高度（避免重渲染抖动） */
const WAVE_BARS = 40;
const BAR_HEIGHTS = Array.from({ length: WAVE_BARS }, (_, i) =>
  30 + Math.sin(i * 0.4) * 12 + ((i * 7) % 11)
);

export function AudioPlayerBar({ src, disabled }: AudioPlayerBarProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!src) return;
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
  }, [src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, [src]);

  const handlePlay = () => {
    audioRef.current?.play();
    setIsPlaying(true);
  };

  const handlePause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = t;
    setCurrentTime(t);
  };

  const progress = duration > 0 ? currentTime / duration : 0;

  if (!src || disabled) {
    return (
      <div className="space-y-2">
        <div className="flex gap-0.5 h-10 items-end">
          {BAR_HEIGHTS.map((h, i) => (
            <div
              key={i}
              className="flex-1 min-w-[2px] rounded-sm bg-black/20"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <button type="button" className="btn-primary p-2" disabled aria-label="播放">
            <Play className="w-4 h-4" />
          </button>
          <button type="button" className="btn-primary p-2" disabled aria-label="暂停">
            <Pause className="w-4 h-4" />
          </button>
          <button type="button" className="btn-primary p-2" disabled aria-label="停止">
            <Square className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <audio ref={audioRef} src={src} preload="metadata" />
      {/* 声波样式进度条：下方 range 可拖拽进度 */}
      <div className="flex gap-0.5 h-10 items-end">
        {BAR_HEIGHTS.map((h, i) => (
          <div key={i} className="flex-1 min-w-[2px] flex flex-col">
            <div
              className={`rounded-sm transition-colors flex-1 min-h-[4px] ${(i / WAVE_BARS) <= progress ? 'bg-black/70' : 'bg-black/25'}`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={duration || 100}
        step={0.1}
        value={currentTime}
        onChange={handleSeek}
        className="w-full h-2 accent-black/70 cursor-pointer"
        aria-label="播放进度"
      />
      <div className="flex gap-2 items-center">
        <button
          type="button"
          onClick={handlePlay}
          disabled={isPlaying}
          className="btn-primary p-2 disabled:opacity-60"
          aria-label="播放"
        >
          <Play className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handlePause}
          disabled={!isPlaying}
          className="btn-primary p-2 disabled:opacity-60"
          aria-label="暂停"
        >
          <Pause className="w-4 h-4" />
        </button>
        <button type="button" onClick={handleStop} className="btn-primary p-2" aria-label="停止">
          <Square className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
