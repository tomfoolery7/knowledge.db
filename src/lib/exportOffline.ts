export interface OfflineExportProgress {
  loaded: number;
  total: number;
}

declare global {
  interface Window {
    __KNOWLEDGE_DB_OFFLINE__?: boolean;
  }
}

/**
 * Returns true when running inside the self-contained single-file offline HTML bundle.
 */
export function isOfflineBundle(): boolean {
  return typeof window !== 'undefined' && Boolean(window.__KNOWLEDGE_DB_OFFLINE__);
}

/**
 * Downloads the exact compiled app bundled as a single self-contained HTML file
 * (`knowledge-db-offline.html`) that works offline on desktop and mobile browsers.
 */
export async function downloadOfflineWebsite(
  onProgress?: (progress: OfflineExportProgress) => void
): Promise<{ filename: string; bytes: number }> {
  const filename = 'knowledge-db-offline.html';
  const response = await fetch(`./${filename}`, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Offline bundle unavailable (${response.status})`);
  }

  const contentLength = Number(response.headers.get('content-length') ?? 0);
  let blob: Blob;

  if (response.body && typeof response.body.getReader === 'function' && contentLength > 0) {
    const reader = response.body.getReader();
    const chunks: BlobPart[] = [];
    let loaded = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        onProgress?.({ loaded: Math.min(loaded, contentLength), total: contentLength });
      }
    }
    blob = new Blob(chunks, { type: 'text/html;charset=utf-8' });
  } else {
    blob = await response.blob();
    if (blob.type !== 'text/html;charset=utf-8') {
      blob = new Blob([blob], { type: 'text/html;charset=utf-8' });
    }
    onProgress?.({ loaded: blob.size || 1, total: blob.size || 1 });
  }

  // Guard against SPA fallback returning the tiny dev index.html instead of the bundled archive.
  const head = await blob.slice(0, Math.min(blob.size, 8192)).text();
  if (blob.size < 500_000 || !head.includes('name="knowledge-db-offline"')) {
    throw new Error('Offline bundle missing or invalid.');
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Keep object URL alive long enough for mobile Safari / Android downloads to finish.
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);

  return { filename, bytes: blob.size };
}
