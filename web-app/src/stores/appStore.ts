/**
 * 全局状态 - Zustand（AGENTSv1.0）
 * 上传状态、人声提取状态、对比结果状态
 */
import { create } from 'zustand';

export type UploadStatus = 'idle' | 'uploading' | 'complete' | 'error';
export type ExtractionStatus = 'idle' | 'extracting' | 'computing' | 'complete' | 'error';
export type ComparisonStatus = 'idle' | 'comparing' | 'complete' | 'failed';

export interface ComparisonResult {
  similarity: number;
  match: boolean;
  confidence: string;
}

interface ExtractedAudio {
  vocal?: string;
  accompaniment?: string;
}

interface AppState {
  /* 上传：音频 A/B 文件与状态 */
  audioA: File | null;
  audioB: File | null;
  audioAUrl: string | null;
  audioBUrl: string | null;
  uploadStatusA: UploadStatus;
  uploadStatusB: UploadStatus;

  /* 人声提取：状态与结果 URL */
  extractionStatus: ExtractionStatus;
  extractedA: ExtractedAudio | null;
  extractedB: ExtractedAudio | null;

  /* 对比结果：状态与结果 */
  comparisonStatus: ComparisonStatus;
  comparisonResult: ComparisonResult | null;

  /* Actions */
  setAudioA: (file: File | null, url?: string | null) => void;
  setAudioB: (file: File | null, url?: string | null) => void;
  setUploadStatusA: (s: UploadStatus) => void;
  setUploadStatusB: (s: UploadStatus) => void;
  setExtractionStatus: (s: ExtractionStatus) => void;
  setExtracted: (a: ExtractedAudio | null, b: ExtractedAudio | null) => void;
  setComparisonStatus: (s: ComparisonStatus) => void;
  setComparisonResult: (r: ComparisonResult | null) => void;
  reset: () => void;
}

const initialState = {
  audioA: null as File | null,
  audioB: null as File | null,
  audioAUrl: null as string | null,
  audioBUrl: null as string | null,
  uploadStatusA: 'idle' as UploadStatus,
  uploadStatusB: 'idle' as UploadStatus,
  extractionStatus: 'idle' as ExtractionStatus,
  extractedA: null as ExtractedAudio | null,
  extractedB: null as ExtractedAudio | null,
  comparisonStatus: 'idle' as ComparisonStatus,
  comparisonResult: null as ComparisonResult | null,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setAudioA: (file, url) =>
    set((state) => ({
      audioA: file,
      audioAUrl: file ? (url ?? state.audioAUrl) : null,
      uploadStatusA: file ? (url ? 'complete' : state.uploadStatusA) : 'idle',
    })),

  setAudioB: (file, url) =>
    set((state) => ({
      audioB: file,
      audioBUrl: file ? (url ?? state.audioBUrl) : null,
      uploadStatusB: file ? (url ? 'complete' : state.uploadStatusB) : 'idle',
    })),

  setUploadStatusA: (uploadStatusA) => set({ uploadStatusA }),
  setUploadStatusB: (uploadStatusB) => set({ uploadStatusB }),
  setExtractionStatus: (extractionStatus) => set({ extractionStatus }),
  setExtracted: (extractedA, extractedB) => set({ extractedA, extractedB }),
  setComparisonStatus: (comparisonStatus) => set({ comparisonStatus }),
  setComparisonResult: (comparisonResult) => set({ comparisonResult }),

  reset: () => set(initialState),
}));
