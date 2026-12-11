export type PlatformType =
  | 'instagram'
  | 'youtube'
  | 'terabox'
  | 'tiktok'
  | 'facebook'
  | 'twitter'
  | 'reddit'
  | 'pinterest'
  | 'direct'
  | 'unknown';

export type InstagramMode =
  | 'all'
  | 'video'
  | 'reels'
  | 'photo'
  | 'dp'
  | 'stories'
  | 'highlights'
  | 'batch'
  | 'youtube'
  | 'terabox';

export type PageView =
  | 'home'
  | 'youtube'
  | 'shorts'
  | 'thumbnail'
  | 'instagram'
  | 'reels'
  | 'video'
  | 'photo'
  | 'dp'
  | 'stories'
  | 'highlights'
  | 'terabox'
  | 'file'
  | 'howTo'
  | 'faq'
  | 'privacy'
  | 'terms';

export type Language = 'en' | 'hi' | 'gu';

export interface DownloadOption {
  id: string;
  quality: string;
  format: 'mp4' | 'mp3' | 'jpg' | 'png' | 'zip' | 'other';
  size?: string;
  url: string;
  downloadId?: string;
  isDirectStream?: boolean;
  hasAudio?: boolean;
  label?: string;
  bitrate?: string;
}

export interface CarouselSlide {
  id: string;
  index: number;
  type: 'image' | 'video';
  url: string;
  downloadUrl: string;
  thumbnailUrl: string;
  quality?: string;
  size?: string;
}

export interface MediaItem {
  id: string;
  originalUrl: string;
  platform: PlatformType;
  contentType?: 'video' | 'reel' | 'photo' | 'carousel' | 'dp' | 'story' | 'highlight' | 'audio';
  title: string;
  description?: string;
  thumbnailUrl: string;
  author?: {
    name: string;
    username?: string;
    avatarUrl?: string;
    profileUrl?: string;
    followerCount?: string;
    isVerified?: boolean;
  };
  duration?: string;
  durationSeconds?: number;
  viewCount?: string;
  likeCount?: string;
  mediaType: 'video' | 'image' | 'carousel' | 'audio' | 'document';
  previewUrl?: string;
  galleryImages?: string[];
  carouselSlides?: CarouselSlide[];
  options: DownloadOption[];
  extractedAt: number;
  isPublicOnly?: boolean;
  teraboxMeta?: {
    fileName: string;
    fileSize: string;
    shareId: string;
    serverTime?: number;
    fastStreamUrl?: string;
    directDownloadUrl?: string;
  };
}

export interface ProfileDPData {
  username: string;
  fullName: string;
  biography?: string;
  avatarHdUrl: string;
  avatarThumbUrl: string;
  followerCount?: string;
  followingCount?: string;
  postsCount?: string;
  isVerified?: boolean;
  isPrivate?: boolean;
  profileUrl: string;
}

export interface StoryHighlightItem {
  id: string;
  title: string;
  coverUrl: string;
  mediaCount: number;
  items: {
    id: string;
    type: 'image' | 'video';
    mediaUrl: string;
    thumbnailUrl: string;
    takenAt?: string;
  }[];
}

export interface HistoryRecord {
  id: string;
  title: string;
  platform: PlatformType;
  contentType?: string;
  thumbnailUrl: string;
  originalUrl: string;
  downloadUrl: string;
  quality: string;
  format: string;
  size?: string;
  timestamp: number;
}

export interface BatchItemState {
  id: string;
  url: string;
  platform: PlatformType;
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
  result?: MediaItem;
}

export interface AdSettings {
  enabled: boolean;
  topBanner: {
    enabled: boolean;
    htmlCode?: string;
  };
  resultAd: {
    enabled: boolean;
    htmlCode?: string;
  };
  sidebarAd: {
    enabled: boolean;
    htmlCode?: string;
  };
  footerAd: {
    enabled: boolean;
    htmlCode?: string;
  };
}

export interface AdminSettings {
  siteName: string;
  tagline: string;
  contactEmail: string;
  rateLimitPerMin: number;
  temporaryCacheTtlMin: number;
  features: {
    video: boolean;
    reels: boolean;
    photo: boolean;
    dp: boolean;
    stories: boolean;
    highlights: boolean;
    batch: boolean;
    terabox: boolean;
    youtube: boolean;
  };
  ads: AdSettings;
}

export interface AdminStats {
  totalDownloads: number;
  todayDownloads: number;
  thisWeekDownloads: number;
  thisMonthDownloads: number;
  failedRequests: number;
  successRate: number;
  anonymousUsers: number;
  contentTypeBreakdown: {
    reels: number;
    video: number;
    photo: number;
    dp: number;
    stories: number;
    highlights: number;
    batch: number;
    youtube: number;
    terabox: number;
  };
  recentLogs: {
    id: string;
    timestamp: number;
    type: string;
    status: 'success' | 'error' | 'rate_limited' | 'private_blocked';
    urlSnippet: string;
    ipHash: string;
  }[];
}
