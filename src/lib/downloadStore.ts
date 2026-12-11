import crypto from "crypto";
import { isAllowedHost } from "./instagram/providers";

export interface DownloadReference {
  id: string;
  targetUrl: string;
  filename: string;
  mimeType: string;
  format: 'mp4' | 'mp3' | 'jpg' | 'png' | string;
  createdAt: number;
  expiresAt: number; // Unix timestamp in ms
  expiresInSeconds: number;
  size?: string;
  isPublicOnly: boolean;
}

// In-Memory Storage for Temporary Download References
const downloadStore = new Map<string, DownloadReference>();

// Default expiration: 1 hour (3600 seconds)
const DEFAULT_TTL_SECONDS = 3600;

/**
 * Creates and registers a temporary download reference.
 */
export function createDownloadReference(params: {
  targetUrl: string;
  filename: string;
  mimeType?: string;
  format?: string;
  ttlSeconds?: number;
  size?: string;
}): DownloadReference {
  const ttl = params.ttlSeconds || DEFAULT_TTL_SECONDS;
  const now = Date.now();
  const id = `dl_${crypto.randomBytes(12).toString("hex")}`;

  // Sanitize filename
  let filename = params.filename.replace(/[/\\?%*:|"<>]/g, "_").trim() || "instagram_media";
  const format = (params.format || (params.targetUrl.includes(".mp4") ? "mp4" : params.targetUrl.includes(".mp3") ? "mp3" : "jpg")).toLowerCase();

  if (!filename.toLowerCase().endsWith(`.${format}`)) {
    filename = `${filename}.${format}`;
  }

  let mimeType = params.mimeType;
  if (!mimeType) {
    if (format === "mp4") mimeType = "video/mp4";
    else if (format === "mp3") mimeType = "audio/mpeg";
    else if (format === "png") mimeType = "image/png";
    else mimeType = "image/jpeg";
  }

  const ref: DownloadReference = {
    id,
    targetUrl: params.targetUrl,
    filename,
    mimeType,
    format,
    createdAt: now,
    expiresAt: now + ttl * 1000,
    expiresInSeconds: ttl,
    size: params.size,
    isPublicOnly: true,
  };

  downloadStore.set(id, ref);
  return ref;
}

/**
 * Retrieves a download reference by ID.
 * Returns reference if valid, or status if expired/not found.
 */
export function getDownloadReference(id: string): {
  found: boolean;
  isExpired: boolean;
  reference?: DownloadReference;
} {
  if (!id || typeof id !== "string") {
    return { found: false, isExpired: false };
  }

  const ref = downloadStore.get(id.trim());
  if (!ref) {
    return { found: false, isExpired: false };
  }

  const now = Date.now();
  if (now > ref.expiresAt) {
    downloadStore.delete(id);
    return { found: true, isExpired: true };
  }

  return { found: true, isExpired: false, reference: ref };
}

/**
 * Periodic cleanup of expired download references.
 */
export function cleanupExpiredDownloads(): number {
  const now = Date.now();
  let cleanedCount = 0;
  for (const [id, ref] of downloadStore.entries()) {
    if (now > ref.expiresAt) {
      downloadStore.delete(id);
      cleanedCount++;
    }
  }
  return cleanedCount;
}

// Automatically clean up expired references every 3 minutes
setInterval(cleanupExpiredDownloads, 3 * 60 * 1000);
