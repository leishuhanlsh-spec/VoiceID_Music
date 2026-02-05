/**
 * 音频上传与播放 - AGENTSv1.0
 * 使用 Zustand 状态，展示上传状态（上传中、完成、错误），wavesurfer.js 波形
 */
import { useMemo, useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import { useAppStore, type UploadStatus } from '../../stores/appStore';
import { WaveSurferPlayer, WaveSurferPlaceholder } from '../WaveSurferPlayer';

const STATUS_TEXT: Record<UploadStatus, string> = {
  idle: '',
  uploading: '上传中',
  complete: '完成',
  error: '错误',
};

interface AudioUploadProps {
  slot: 'A' | 'B';
  label?: string;
}

export function AudioUpload({ slot, label }: AudioUploadProps) {
  const isA = slot === 'A';
  const file = useAppStore((s) => (isA ? s.audioA : s.audioB));
  const status = useAppStore((s) => (isA ? s.uploadStatusA : s.uploadStatusB));
  const setAudio = useAppStore((s) => (isA ? s.setAudioA : s.setAudioB));
  const setUploadStatus = useAppStore((s) => (isA ? s.setUploadStatusA : s.setUploadStatusB));

  const objectUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => {
    if (objectUrl && file) setAudio(file, objectUrl);
    return () => {
      objectUrl && URL.revokeObjectURL(objectUrl);
    };
  }, [file, objectUrl, setAudio]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith('audio/')) {
      setUploadStatus('error');
      return;
    }
    setUploadStatus('uploading');
    setAudio(selected, undefined);
  };

  const handleCancel = () => {
    setAudio(null);
    setUploadStatus('idle');
  };

  const displayLabel = label ?? (slot === 'A' ? '音频 A' : '音频 B');

  return (
    <div>
      <p className="font-bold text-black mb-2 flex items-center gap-2">
        <Upload className="w-4 h-4" aria-hidden />
        {displayLabel}
        {status !== 'idle' && (
          <span
            className={`text-sm font-normal ${
              status === 'error' ? 'text-red-600' : status === 'complete' ? 'text-green-700' : 'text-black/70'
            }`}
          >
            {STATUS_TEXT[status]}
          </span>
        )}
      </p>
      <div className="rounded-lg border border-black/20 bg-black/5 min-h-[120px] p-4">
        {!file ? (
          <label className="flex flex-col items-center justify-center gap-2 cursor-pointer h-full min-h-[88px]">
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`上传${displayLabel}`}
            />
            <Upload className="w-10 h-10 text-black/40" aria-hidden />
            <span className="text-sm text-black/60">点击或拖拽上传</span>
          </label>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-black truncate flex-1">{file.name}</p>
              <button
                type="button"
                onClick={handleCancel}
                className="p-1 rounded hover:bg-black/10 transition-colors flex-shrink-0"
                aria-label="取消"
              >
                <X className="w-4 h-4 text-black/70" />
              </button>
            </div>
            {objectUrl ? (
              <WaveSurferPlayer src={objectUrl} />
            ) : (
              <WaveSurferPlaceholder />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
