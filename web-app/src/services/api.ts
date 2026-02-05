/**
 * API 调用封装 - 后续对接声纹对比后端
 */

// 后端基础路径，后续请求使用
export const API_BASE = import.meta.env.VITE_API_BASE ?? '/api';

export async function compareVoiceprints(
  _audioA: Blob,
  _audioB: Blob,
  _mode: 'fast' | 'accurate' = 'accurate'
): Promise<{ similarity: number; match: boolean; confidence: string }> {
  // 占位：后续实现 multipart 上传与结果解析
  await new Promise((r) => setTimeout(r, 100));
  return { similarity: 0, match: false, confidence: 'low' };
}
