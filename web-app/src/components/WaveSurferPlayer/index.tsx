/**
 * 使用 wavesurfer.js 展示音频波形，可拖拽进度（AGENTSv1.0）
 * 仅在传入 src 时挂载，避免 hook 条件调用
 */
import { useRef } from 'react';
import { useWavesurfer } from '@wavesurfer/react';
import { Play, Pause, Square } from 'lucide-react';

const BAR_HEIGHTS = Array.from({ length: 40 }, (_, i) => 30 + Math.sin(i * 0.4) * 12 + ((i * 7) % 11));

/** 无音频时的占位条 */
export function WaveSurferPlaceholder() {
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

interface WaveSurferPlayerProps {
  src: string;
  height?: number;
}

/** 有音频时使用 wavesurfer 绘制波形，点击波形可拖拽进度 */
export function WaveSurferPlayer({ src, height = 64 }: WaveSurferPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { wavesurfer, isReady, isPlaying } = useWavesurfer({
    container: containerRef,
    url: src,
    waveColor: 'rgba(0,0,0,0.35)',
    progressColor: 'rgba(0,0,0,0.7)',
    cursorColor: 'rgba(0,0,0,0.5)',
    height,
    barWidth: 2,
    barGap: 1,
    barRadius: 1,
    normalize: true,
  });

  const handlePlay = () => wavesurfer?.playPause();
  const handleStop = () => wavesurfer?.stop();

  return (
    <div className="space-y-2">
      <div ref={containerRef} className="min-h-[64px]" />
      <div className="flex gap-2 items-center">
        <button
          type="button"
          onClick={handlePlay}
          disabled={!isReady}
          className="btn-primary p-2 disabled:opacity-60"
          aria-label={isPlaying ? '暂停' : '播放'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={handleStop}
          disabled={!isReady}
          className="btn-primary p-2 disabled:opacity-60"
          aria-label="停止"
        >
          <Square className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
