/**
 * 人声提取 - AGENTSv1.0 (37-38)
 * 导出按钮；保存到本地后再弹窗提示下载成功（时机由 services/download 埋点控制）
 */
import { useState, useEffect } from 'react';
import { Mic, ChevronDown, ChevronUp, Download, Music2, CheckCircle } from 'lucide-react';
import { useAppStore, type ExtractionStatus } from '../../stores/appStore';
import { WaveSurferPlayer } from '../WaveSurferPlayer';
import { triggerBlobDownload, onDownloadComplete, clearDownloadCompleteCallback } from '../../services/download';

const EXTRACTION_STATUS_TEXT: Record<ExtractionStatus, string> = {
  idle: '',
  extracting: '提取特征',
  computing: '计算中',
  complete: '完成',
  error: '错误',
};

/** 下载成功弹窗提示（AGENTSv1.0 38） */
function DownloadSuccessToast({ show, onClose }: { show: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onClose, 2000);
    return () => clearTimeout(t);
  }, [show, onClose]);

  if (!show) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-live="polite"
    >
      <div className="rounded-lg border border-black/20 bg-white shadow-lg px-6 py-4 flex items-center gap-3 min-w-[200px]">
        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" aria-hidden />
        <span className="font-medium text-black">下载成功</span>
      </div>
    </div>
  );
}

/** 处理完成后单个预览模块：wavesurfer 波形 + 导出（通过 download 服务，保存完成后再提示） */
function PreviewModule({
  title,
  src,
  filename,
}: {
  title: string;
  src: string;
  filename: string;
}) {
  const handleExport = () => {
    triggerBlobDownload(src, filename);
  };
  return (
    <div className="rounded-lg border border-black/20 bg-black/5 p-4">
      <div className="flex items-center justify-between mb-2">
        <p className="font-bold text-black text-sm">{title}</p>
        <button
          type="button"
          onClick={handleExport}
          className="btn-primary p-2"
          aria-label={`导出 ${title}`}
          title="导出音频"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
      <WaveSurferPlayer src={src} />
    </div>
  );
}

/** 未处理完成时：一个空白边框 + 图标 + 提示 */
function EmptyPreviewPlaceholder() {
  return (
    <div className="rounded-lg border border-black/20 bg-black/5 min-h-[160px] flex flex-col items-center justify-center gap-3 p-6">
      <Music2 className="w-12 h-12 text-black/35" aria-hidden />
      <p className="text-sm text-black/60 text-center">
        点击「提取人声/伴奏」获取结果
      </p>
    </div>
  );
}

/** 处理完成后单个格子无数据时的占位（4 格中某一格暂无） */
function EmptySlotPlaceholder({ title }: { title: string }) {
  return (
    <div className="rounded-lg border border-black/20 bg-black/5 p-4 min-h-[120px] flex flex-col items-center justify-center gap-2">
      <p className="font-bold text-black text-sm">{title}</p>
      <span className="text-xs text-black/50">暂无</span>
    </div>
  );
}

export function VocalExtraction() {
  const [collapsed, setCollapsed] = useState(false);
  const [showDownloadToast, setShowDownloadToast] = useState(false);

  // 埋点：下载完成（当前为延迟模拟，后端可在响应结束后调用 notifyDownloadComplete）
  useEffect(() => {
    onDownloadComplete(() => setShowDownloadToast(true));
    return () => clearDownloadCompleteCallback();
  }, []);

  const extractionStatus = useAppStore((s) => s.extractionStatus);
  const extractedA = useAppStore((s) => s.extractedA);
  const extractedB = useAppStore((s) => s.extractedB);
  const audioAUrl = useAppStore((s) => s.audioAUrl);
  const audioBUrl = useAppStore((s) => s.audioBUrl);
  const setExtractionStatus = useAppStore((s) => s.setExtractionStatus);
  const setExtracted = useAppStore((s) => s.setExtracted);

  const isComplete = extractionStatus === 'complete';

  const handleExtract = () => {
    setExtractionStatus('extracting');
    setTimeout(() => setExtractionStatus('computing'), 600);
    setTimeout(() => {
      setExtractionStatus('complete');
      // 处理成功后写入提取结果，便于展示 4 个预览框（无上传时用空对象占位）
      setExtracted(
        audioAUrl ? { vocal: audioAUrl, accompaniment: audioAUrl } : null,
        audioBUrl ? { vocal: audioBUrl, accompaniment: audioBUrl } : null
      );
    }, 1200);
  };

  return (
    <div>
      <DownloadSuccessToast show={showDownloadToast} onClose={() => setShowDownloadToast(false)} />
      <p className="font-bold text-black mb-2 flex items-center gap-2">
        <Mic className="w-4 h-4" aria-hidden />
        提取人声/伴奏
        {extractionStatus !== 'idle' && (
          <span
            className={`text-sm font-normal ${
              extractionStatus === 'error' ? 'text-red-600' : extractionStatus === 'complete' ? 'text-green-700' : 'text-black/70'
            }`}
          >
            {EXTRACTION_STATUS_TEXT[extractionStatus]}
          </span>
        )}
      </p>
      <button type="button" className="btn-primary mb-4" onClick={handleExtract}>
        提取人声/伴奏
      </button>
      <div>
        <div className="font-bold text-black mb-2 flex items-center justify-between">
          <span>人声与伴奏预览</span>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-1 text-sm font-medium hover:opacity-80 transition-opacity"
            aria-expanded={!collapsed}
          >
            {collapsed ? <>展开 <ChevronDown className="w-4 h-4" /></> : <>折叠 <ChevronUp className="w-4 h-4" /></>}
          </button>
        </div>
        {!collapsed && (
          <div className="mt-2">
            {!isComplete ? (
              <EmptyPreviewPlaceholder />
            ) : (
              /* 处理成功后固定展示 4 个预览框：第一排 A人声、B人声，第二排 A伴奏、B伴奏 */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {extractedA?.vocal ? (
                  <PreviewModule
                    title="音频 A - 人声"
                    src={extractedA.vocal}
                    filename="audio-a-vocal.wav"
                  />
                ) : (
                  <EmptySlotPlaceholder title="音频 A - 人声" />
                )}
                {extractedB?.vocal ? (
                  <PreviewModule
                    title="音频 B - 人声"
                    src={extractedB.vocal}
                    filename="audio-b-vocal.wav"
                  />
                ) : (
                  <EmptySlotPlaceholder title="音频 B - 人声" />
                )}
                {extractedA?.accompaniment ? (
                  <PreviewModule
                    title="音频 A - 伴奏"
                    src={extractedA.accompaniment}
                    filename="audio-a-accompaniment.wav"
                  />
                ) : (
                  <EmptySlotPlaceholder title="音频 A - 伴奏" />
                )}
                {extractedB?.accompaniment ? (
                  <PreviewModule
                    title="音频 B - 伴奏"
                    src={extractedB.accompaniment}
                    filename="audio-b-accompaniment.wav"
                  />
                ) : (
                  <EmptySlotPlaceholder title="音频 B - 伴奏" />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
