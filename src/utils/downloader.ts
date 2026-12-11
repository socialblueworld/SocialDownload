// Helper utility for offline file downloading in browser & mobile environments

export interface DownloadProgress {
  loaded: number;
  total: number;
  percent: number;
  status: 'starting' | 'downloading' | 'saving' | 'completed' | 'error';
  stageMessage?: string;
  errorMessage?: string;
  blobUrl?: string;
  blob?: Blob;
  fileName?: string;
}

/**
 * Downloads a media file directly into browser / phone storage as a clean offline file.
 * Reads the response stream in chunks and saves via local in-memory Blob URL,
 * completely avoiding browser proxy auth / cookie interception errors.
 */
export async function downloadMediaFile(
  url: string,
  fileName: string,
  mimeType: string = 'video/mp4',
  onProgress?: (progress: DownloadProgress) => void
): Promise<{ success: boolean; blob?: Blob; blobUrl?: string; error?: string }> {
  // Resolve relative URLs to same-origin
  const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

  try {
    if (onProgress) {
      onProgress({
        loaded: 0,
        total: 100,
        percent: 5,
        status: 'starting',
        stageMessage: 'Connecting to media server...',
        fileName,
      });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);

    const response = await fetch(fullUrl, {
      method: 'GET',
      credentials: 'same-origin',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const contentType = (response.headers.get('content-type') || '').toLowerCase();

    // Check if the response returned a JSON error instead of binary stream
    if (contentType.includes('application/json')) {
      const errorJson = await response.json().catch(() => ({}));
      if (errorJson.error === 'DOWNLOAD_EXPIRED' || response.status === 410) {
        throw new Error(errorJson.message || 'This download link has expired. Please search again.');
      }
      if (errorJson.error === 'MEDIA_UNAVAILABLE' || errorJson.error || errorJson.message) {
        throw new Error(errorJson.message || errorJson.error || 'This media stream is currently unavailable.');
      }
    }

    if (!response.ok) {
      if (response.status === 410) {
        throw new Error('This download link has expired. Please search again.');
      }
      throw new Error(`Media server responded with status ${response.status}.`);
    }

    const contentLengthHeader = response.headers.get('content-length');
    const contentLength = contentLengthHeader ? parseInt(contentLengthHeader, 10) : 0;
    const resolvedMime = response.headers.get('content-type') || mimeType || 'video/mp4';

    let blob: Blob;

    // Stream chunks with live progress tracking
    if (response.body) {
      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let receivedBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          receivedBytes += value.length;

          if (onProgress) {
            let percent = 50;
            if (contentLength > 0) {
              percent = Math.min(98, Math.max(10, Math.round((receivedBytes / contentLength) * 100)));
            } else {
              // Estimate progression for chunked streams without content-length header
              percent = Math.min(95, 10 + Math.round((receivedBytes / (1024 * 1024)) * 4));
            }

            const mbLoaded = (receivedBytes / (1024 * 1024)).toFixed(1);
            const mbTotal = contentLength > 0 ? (contentLength / (1024 * 1024)).toFixed(1) : '';

            onProgress({
              loaded: receivedBytes,
              total: contentLength || receivedBytes,
              percent,
              status: 'downloading',
              stageMessage: contentLength > 0 
                ? `Downloading: ${mbLoaded} MB / ${mbTotal} MB (${percent}%)`
                : `Downloading: ${mbLoaded} MB...`,
              fileName,
            });
          }
        }
      }

      blob = new Blob(chunks, { type: resolvedMime });
    } else {
      const rawBlob = await response.blob();
      blob = new Blob([rawBlob], { type: resolvedMime });
    }

    if (onProgress) {
      onProgress({
        loaded: blob.size,
        total: blob.size,
        percent: 99,
        status: 'saving',
        stageMessage: 'Saving to your phone/device...',
        fileName,
      });
    }

    // Create an offline Object URL from the in-memory Blob
    const blobUrl = URL.createObjectURL(blob);

    // Save directly to device storage using local blob anchor
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
      if (document.body.contains(a)) {
        document.body.removeChild(a);
      }
    }, 4000);

    if (onProgress) {
      onProgress({
        loaded: blob.size,
        total: blob.size,
        percent: 100,
        status: 'completed',
        stageMessage: 'Saved to Downloads Successfully',
        blobUrl,
        blob,
        fileName,
      });
    }

    return { success: true, blob, blobUrl };
  } catch (error: any) {
    console.error('Download error:', error);
    const msg = error?.name === 'AbortError'
      ? 'Download timed out. Please try again.'
      : error?.message || 'Failed to download file to device.';

    if (onProgress) {
      onProgress({
        loaded: 0,
        total: 0,
        percent: 0,
        status: 'error',
        errorMessage: msg,
        fileName,
      });
    }
    return { success: false, error: msg };
  }
}

/**
 * Direct native browser download fallback
 */
export function triggerBrowserDirectDownload(url: string, fileName: string): void {
  downloadMediaFile(url, fileName);
}

/**
 * Native Web Share API to directly save/share to Android/iOS Gallery & Files
 */
export async function shareFileToDevice(
  blob: Blob,
  fileName: string,
  title: string
): Promise<boolean> {
  try {
    if (typeof navigator === 'undefined') return false;

    const file = new File([blob], fileName, { type: blob.type || 'video/mp4' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: title || fileName,
        text: `Downloaded via MediaGrabber: ${fileName}`,
      });
      return true;
    }
    return false;
  } catch (err) {
    console.warn('Web share cancelled or unsupported:', err);
    return false;
  }
}
