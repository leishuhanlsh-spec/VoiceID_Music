/**
 * 导出/下载能力与「下载完成」埋点
 *
 * 浏览器无法获知「文件已保存到本地」的真实事件（<a download> 无完成回调），
 * 当前：blob 下载用延迟模拟「保存完成」后再提示用户。
 * 后端接入时：可在「后端响应流结束」或「后端返回下载完成通知」时调用
 * notifyDownloadComplete()，再展示「下载成功」。
 */

/** 当前 blob 下载时，延迟多少毫秒后视为「保存完成」并触发回调（用于弹窗时机） */
const BLOB_DOWNLOAD_COMPLETE_DELAY_MS = 2500;

/** 下载完成通知回调（埋点：前端延迟 / 后端响应结束时调用） */
let downloadCompleteCallback: (() => void) | null = null;

/**
 * 注册「下载完成」时的回调（用于显示下载成功弹窗等）
 * 埋点：后续后端下载可在 response 流结束后调用 notifyDownloadComplete()
 */
export function onDownloadComplete(callback: () => void): void {
  downloadCompleteCallback = callback;
}

export function clearDownloadCompleteCallback(): void {
  downloadCompleteCallback = null;
}

/**
 * 通知「下载已完成」
 * 当前：仅由 triggerBlobDownload 在延迟后调用。
 * 后端：可在接口响应结束或 WebSocket/SSE 收到完成消息时调用。
 */
export function notifyDownloadComplete(): void {
  downloadCompleteCallback?.();
}

/**
 * 触发 blob URL 下载，并在延迟后触发「下载完成」回调（模拟保存到本地完成）
 */
export function triggerBlobDownload(src: string, filename: string): void {
  if (!src) return;
  const a = document.createElement('a');
  a.href = src;
  a.download = filename;
  a.click();

  // 埋点：blob 无真实完成事件，用延迟模拟；后端下载可改为在 response 结束后调用 notifyDownloadComplete()
  setTimeout(() => {
    notifyDownloadComplete();
  }, BLOB_DOWNLOAD_COMPLETE_DELAY_MS);
}

/**
 * 后端下载时：在响应流结束或保存到本地后调用 notifyDownloadComplete()，
 * 即可触发已注册的「下载成功」提示。
 * 示例：fetch(downloadUrl).then(res => res.blob()).then(blob => { 保存; notifyDownloadComplete(); })
 */
