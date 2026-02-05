/**
 * 音频处理工具 - 格式校验、预处理等
 */

export const SUPPORTED_AUDIO_TYPES = ['audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/webm'];
export const MAX_FILE_SIZE_MB = 50;

export function isSupportedType(type: string): boolean {
  return SUPPORTED_AUDIO_TYPES.some((t) => type.toLowerCase().includes(t) || type === 'audio/*');
}

export function isWithinSizeLimit(bytes: number): boolean {
  return bytes <= MAX_FILE_SIZE_MB * 1024 * 1024;
}
