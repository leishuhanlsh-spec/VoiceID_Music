/**
 * 声纹对比状态 - 占位，后续可使用 Zustand
 */

export interface ComparisonState {
  audioA: File | null;
  audioB: File | null;
  status: 'idle' | 'uploading' | 'processing' | 'done' | 'error';
  result: { similarity: number; match: boolean; confidence: string } | null;
}

export const initialComparisonState: ComparisonState = {
  audioA: null,
  audioB: null,
  status: 'idle',
  result: null,
};
