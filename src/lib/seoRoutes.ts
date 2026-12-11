import { PageView } from '../types';

export interface SeoRouteConfig {
  path: string;
  alternatePaths?: string[];
  pageView: PageView;
  platform: 'home' | 'youtube' | 'instagram' | 'terabox';
  category: 'YouTube' | 'Instagram' | 'TeraBox' | 'Home' | 'Legal';
  shortName: string;
  h1Title: string;
  h2Subtitle: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  inputPlaceholder: string;
  canonicalPath: string;
  breadcrumbs: { name: string; path: string }[];
  features: { icon: string; title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
}

export const SEO_ROUTES: Record<string, SeoRouteConfig> = {
  // HOME PAGE
  home: {
    path: '/',
    pageView: 'home',
    platform: 'home',
    category: 'Home',
    shortName: 'Home',
    h1Title: 'Social Downloads — All-in-One Media Downloader',
    h2Subtitle: 'Direct, high-speed downloads from YouTube, Instagram & TeraBox. No app installation needed.',
    badge: 'Multi-Platform 3-in-1 Hub',
    seoTitle: 'Social Downloads — Fastest YouTube, Instagram & TeraBox Downloader',
    seoDescription: 'Download YouTube videos & shorts, Instagram reels & photos, and TeraBox cloud files in high speed. 100% free with offline saving.',
    keywords: ['social downloads', 'video downloader', 'instagram reel download', 'youtube video download', 'terabox file download'],
    inputPlaceholder: 'Paste any YouTube, Instagram, or TeraBox link here...',
    canonicalPath: '/',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    features: [
      { icon: 'Zap', title: 'Ultra Fast Processing', desc: 'Instant URL analysis and direct streaming to your device without annoying ads.' },
      { icon: 'ShieldCheck', title: '100% Safe & Secure', desc: 'No registration, no personal logins, and direct TLS encrypted file transfers.' },
      { icon: 'HardDrive', title: 'Direct Offline Storage', desc: 'Files save directly to your Phone Gallery or PC Downloads folder for offline playback.' },
    ],
    faqs: [
      { question: 'What is Social Downloads?', answer: 'Social Downloads is a free, high-speed online tool that allows you to download public media from YouTube (Videos, Shorts, Thumbnails), Instagram (Reels, Videos, Photos, DP, Stories), and TeraBox (Videos, Files).' },
      { question: 'Is Social Downloads free to use?', answer: 'Yes, all downloading features across YouTube, Instagram, and TeraBox are 100% free with unlimited daily downloads.' },
      { question: 'Do I need to install any app or extension?', answer: 'No, Social Downloads runs entirely in your web browser on Android, iPhone, Windows, Mac, or Linux.' },
    ],
  },

  // ==========================================
  // YOUTUBE LANDING PAGES
  // ==========================================
  'youtube-video': {
    path: '/youtube/video-downloader',
    alternatePaths: ['/youtube', '/youtube/video'],
    pageView: 'youtube',
    platform: 'youtube',
    category: 'YouTube',
    shortName: 'Video Downloader',
    h1Title: 'YouTube Video Downloader',
    h2Subtitle: 'Download YouTube videos in 1080p Full HD, 720p, 4K & MP3 Audio at maximum speed.',
    badge: 'YouTube 1080p / 4K MP4',
    seoTitle: 'YouTube Video Downloader — Fast & Free 1080p, 4K MP4 | Social Downloads',
    seoDescription: 'Download YouTube videos in Full HD (1080p, 720p, 4K) & high bitrate MP3. 100% free, no software required, direct device saving.',
    keywords: ['youtube video download', 'youtube video downloader', 'download youtube videos 1080p', 'save youtube video online', 'youtube mp4 download'],
    inputPlaceholder: 'Paste YouTube video link (e.g. https://www.youtube.com/watch?v=...)',
    canonicalPath: '/youtube/video-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'YouTube', path: '/youtube/video-downloader' },
      { name: 'Video Downloader', path: '/youtube/video-downloader' },
    ],
    features: [
      { icon: 'Film', title: 'High Definition (1080p / 4K)', desc: 'Grab crystal clear high resolution videos with original audio synchronization.' },
      { icon: 'Zap', title: 'No Buffering', desc: 'Direct CDN proxy servers deliver max download bandwidth straight to your browser.' },
      { icon: 'Download', title: 'MP3 & MP4 Formats', desc: 'Easily select between Full HD MP4 video or pure 320kbps MP3 audio extract.' },
    ],
    faqs: [
      { question: 'How to download a YouTube video?', answer: 'Copy the YouTube video link, paste it into the box above, click Download, and select your preferred quality (1080p, 720p, 480p, or MP3).' },
      { question: 'Can I download YouTube videos on mobile?', answer: 'Yes! It works smoothly on Android and iOS browsers. Files are saved directly to your phone storage.' },
    ],
  },

  'youtube-shorts': {
    path: '/youtube/shorts-downloader',
    alternatePaths: ['/youtube/shorts'],
    pageView: 'youtube',
    platform: 'youtube',
    category: 'YouTube',
    shortName: 'Shorts Downloader',
    h1Title: 'YouTube Shorts Downloader',
    h2Subtitle: 'Download YouTube Shorts in high quality MP4 vertical format without watermark.',
    badge: 'YouTube Shorts HD',
    seoTitle: 'YouTube Shorts Downloader — Download Shorts in HD MP4 | Social Downloads',
    seoDescription: 'Download YouTube Shorts videos in high quality MP4 directly to your gallery or PC. Free, instant, and watermark-free.',
    keywords: ['youtube shorts download', 'download youtube shorts', 'save youtube shorts online', 'youtube shorts video download hd'],
    inputPlaceholder: 'Paste YouTube Shorts link (e.g. https://www.youtube.com/shorts/...)',
    canonicalPath: '/youtube/shorts-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'YouTube', path: '/youtube/video-downloader' },
      { name: 'Shorts Downloader', path: '/youtube/shorts-downloader' },
    ],
    features: [
      { icon: 'Film', title: 'Original Vertical 9:16 HD', desc: 'Retain the original vertical mobile format in crisp 1080x1920 HD.' },
      { icon: 'Zap', title: 'Instant Link Detection', desc: 'Shorts URLs (youtube.com/shorts/...) are automatically recognized and processed in seconds.' },
      { icon: 'ShieldCheck', title: 'Clean Offline Video', desc: 'Get clean MP4 video ready for offline viewing and personal archive.' },
    ],
    faqs: [
      { question: 'How do I download a YouTube Shorts video?', answer: 'In YouTube app or web, tap "Share" on the Short, copy the link, paste it here and click Download.' },
    ],
  },

  'youtube-thumbnail': {
    path: '/youtube/thumbnail-downloader',
    alternatePaths: ['/youtube/thumbnail', '/youtube/thumbnails'],
    pageView: 'youtube',
    platform: 'youtube',
    category: 'YouTube',
    shortName: 'Thumbnail Downloader',
    h1Title: 'YouTube Thumbnail Downloader',
    h2Subtitle: 'Grab YouTube video thumbnails in Ultra HD (4K), Max Resolution (1080p), and Standard HD.',
    badge: 'YouTube 4K Thumbnail Grabber',
    seoTitle: 'YouTube Thumbnail Downloader — Grab HD, 1080p & 4K Cover Art | Social Downloads',
    seoDescription: 'Download YouTube video cover images and thumbnails in Maximum Resolution (1080p/4K), High Quality, and Standard Definition JPG.',
    keywords: ['youtube thumbnail download', 'youtube thumbnail downloader', 'download youtube cover image', 'grab youtube 4k thumbnail'],
    inputPlaceholder: 'Paste YouTube video or shorts link to grab full-resolution thumbnail...',
    canonicalPath: '/youtube/thumbnail-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'YouTube', path: '/youtube/video-downloader' },
      { name: 'Thumbnail Downloader', path: '/youtube/thumbnail-downloader' },
    ],
    features: [
      { icon: 'Sparkles', title: 'Ultra HD 4K / 1080p Cover', desc: 'Direct access to maxresdefault.jpg uncompressed cover artwork.' },
      { icon: 'Download', title: 'One-Click JPG Save', desc: 'Download high quality JPG thumbnail images instantly with a single click.' },
    ],
    faqs: [
      { question: 'What qualities of thumbnails are available?', answer: 'You can download Max Resolution (1920x1080 / 4K), High Definition (640x480), and Medium resolution.' },
    ],
  },

  // ==========================================
  // INSTAGRAM LANDING PAGES
  // ==========================================
  'instagram-video': {
    path: '/instagram/video-downloader',
    alternatePaths: ['/instagram', '/instagram/video'],
    pageView: 'instagram',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'Video Downloader',
    h1Title: 'Instagram Video Downloader',
    h2Subtitle: 'Download Instagram videos in original 1080p HD MP4 format directly to your device.',
    badge: 'Instagram 1080p HD Video',
    seoTitle: 'Instagram Video Downloader — Fast, Free 1080p MP4 | Social Downloads',
    seoDescription: 'Download Instagram videos online in 1080p Full HD MP4. Free Instagram video saver without login, watermark, or app installation.',
    keywords: ['instagram video download', 'instagram video downloader', 'save ig video online', 'download insta videos hd'],
    inputPlaceholder: 'Paste Instagram video link (e.g. https://www.instagram.com/p/... or /reel/...)',
    canonicalPath: '/instagram/video-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'Video Downloader', path: '/instagram/video-downloader' },
    ],
    features: [
      { icon: 'Film', title: 'Original HD Quality', desc: 'Stream and save pristine Instagram videos in full original frame rate and clarity.' },
      { icon: 'ShieldCheck', title: 'No Account Login', desc: '100% private. You never need to enter your Instagram password or username.' },
      { icon: 'HardDrive', title: 'Save to Gallery', desc: 'Direct download to Android Gallery or iOS Camera Roll via Safari/Chrome.' },
    ],
    faqs: [
      { question: 'How to download Instagram videos?', answer: 'Tap the three dots on the Instagram post, tap Share/Copy Link, paste it above, and hit Download.' },
    ],
  },

  'instagram-reels': {
    path: '/instagram/reels-downloader',
    alternatePaths: ['/instagram/reel', '/instagram/reels', '/reels'],
    pageView: 'reels',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'Reels Downloader',
    h1Title: 'Instagram Reels Downloader',
    h2Subtitle: 'Download Instagram Reels in high definition with audio and zero watermark.',
    badge: 'Instagram Reels HD MP4',
    seoTitle: 'Instagram Reels Downloader — Download IG Reels with Audio HD | Social Downloads',
    seoDescription: 'Download Instagram Reels in 1080p HD with crystal clear audio. Fast, free online Instagram reel saver for Android, iPhone, and PC.',
    keywords: ['instagram reel download', 'instagram reels downloader', 'download ig reels with audio', 'insta reel saver online'],
    inputPlaceholder: 'Paste Instagram Reel link (e.g. https://www.instagram.com/reel/...)',
    canonicalPath: '/instagram/reels-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'Reels Downloader', path: '/instagram/reels-downloader' },
    ],
    features: [
      { icon: 'Film', title: 'Original Reel Audio Included', desc: 'Videos are extracted with full high-fidelity audio tracks intact.' },
      { icon: 'Zap', title: 'High Speed CDN', desc: 'Optimized server proxy bypasses Instagram speed throttling.' },
    ],
    faqs: [
      { question: 'Can I download Instagram Reels with audio?', answer: 'Yes! All Reels downloaded through Social Downloads include the original audio track.' },
    ],
  },

  'instagram-photo': {
    path: '/instagram/photo-downloader',
    alternatePaths: ['/instagram/photos', '/instagram/photo', '/photo'],
    pageView: 'photo',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'Photo Downloader',
    h1Title: 'Instagram Photo & Carousel Downloader',
    h2Subtitle: 'Save high-resolution Instagram single photos, multi-image posts, and carousels.',
    badge: 'Instagram HD Photos & Carousels',
    seoTitle: 'Instagram Photo Downloader — Save IG Photos & Carousels in HD | Social Downloads',
    seoDescription: 'Download high resolution Instagram photos and carousel albums in original quality JPG. Fast and free Instagram image downloader.',
    keywords: ['instagram photo download', 'instagram photo downloader', 'save instagram carousel', 'download ig photos hd'],
    inputPlaceholder: 'Paste Instagram Photo or Carousel link (e.g. https://www.instagram.com/p/...)',
    canonicalPath: '/instagram/photo-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'Photo Downloader', path: '/instagram/photo-downloader' },
    ],
    features: [
      { icon: 'Sparkles', title: 'Full Carousel Extraction', desc: 'Extract all multiple slides and photos from a carousel post in one go.' },
      { icon: 'Download', title: 'Original Uncompressed JPG', desc: 'Save uncompressed photos without resolution loss.' },
    ],
    faqs: [
      { question: 'Can I download all photos from a multi-photo carousel?', answer: 'Yes! Our tool detects all slides in a carousel post and allows you to download each one individually or all at once.' },
    ],
  },

  'instagram-dp': {
    path: '/instagram/dp-downloader',
    alternatePaths: ['/instagram/dp', '/instagram/profile-picture', '/dp'],
    pageView: 'dp',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'DP Downloader',
    h1Title: 'Instagram DP & Profile Picture Downloader',
    h2Subtitle: 'View, zoom, and download full size high-resolution Instagram profile pictures (DP).',
    badge: 'Full Size Instagram DP Zoom',
    seoTitle: 'Instagram DP Downloader — View & Download Full Size Profile Picture (HD) | Social Downloads',
    seoDescription: 'Download full resolution Instagram profile pictures (DP) online. View & zoom HD DP of any public Instagram username or profile link.',
    keywords: ['instagram dp download', 'instagram dp downloader', 'view instagram profile picture full size', 'insta dp zoom download hd'],
    inputPlaceholder: 'Paste profile link or username (e.g. @username or instagram.com/username)',
    canonicalPath: '/instagram/dp-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'DP Downloader', path: '/instagram/dp-downloader' },
    ],
    features: [
      { icon: 'Sparkles', title: 'HD Resolution Zoom', desc: 'Fetches the highest resolution 1080x1080 uncropped avatar from Instagram servers.' },
      { icon: 'ShieldCheck', title: 'Anonymous Viewing', desc: 'Profile owners will never know you viewed or downloaded their profile picture.' },
    ],
    faqs: [
      { question: 'Can I download DP using just a username?', answer: 'Yes! You can enter "@username", the username itself, or the full profile URL (instagram.com/username).' },
    ],
  },

  'instagram-stories': {
    path: '/instagram/stories-downloader',
    alternatePaths: ['/instagram/story', '/instagram/stories', '/stories'],
    pageView: 'stories',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'Stories Downloader',
    h1Title: 'Instagram Stories Downloader',
    h2Subtitle: 'Download and save active public Instagram stories anonymously before they expire in 24 hours.',
    badge: 'Anonymous IG Story Saver',
    seoTitle: 'Instagram Story Downloader — Save IG Stories Anonymously | Social Downloads',
    seoDescription: 'Download public Instagram stories anonymously in Full HD MP4 and JPG. Save disappearing 24-hour stories permanently to your device.',
    keywords: ['instagram story download', 'instagram story downloader', 'save ig stories anonymously', 'download instagram stories online'],
    inputPlaceholder: 'Paste story link or public profile username to extract active stories...',
    canonicalPath: '/instagram/stories-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'Stories Downloader', path: '/instagram/stories-downloader' },
    ],
    features: [
      { icon: 'ShieldCheck', title: '100% Anonymous', desc: 'View and save stories without appearing in the user’s seen list.' },
      { icon: 'Film', title: 'Story Videos & Photos', desc: 'Supports both 15s video clips and full screen story photos.' },
    ],
    faqs: [
      { question: 'Does the user know I downloaded their story?', answer: 'No, all extraction is performed server-side completely anonymously without logging into your account.' },
    ],
  },

  'instagram-highlights': {
    path: '/instagram/highlights-downloader',
    alternatePaths: ['/instagram/highlight', '/instagram/highlights', '/highlights'],
    pageView: 'highlights',
    platform: 'instagram',
    category: 'Instagram',
    shortName: 'Highlights Downloader',
    h1Title: 'Instagram Highlights Downloader',
    h2Subtitle: 'Download saved Instagram profile highlights in high definition video and photo formats.',
    badge: 'Instagram Highlight Saver',
    seoTitle: 'Instagram Highlights Downloader — Save Profile Highlights HD | Social Downloads',
    seoDescription: 'Download Instagram profile highlights in HD MP4/JPG. Fast and free highlight saver for public Instagram accounts.',
    keywords: ['instagram highlight download', 'instagram highlights downloader', 'save instagram highlights hd', 'download ig profile highlights'],
    inputPlaceholder: 'Paste Instagram highlight link (e.g. instagram.com/stories/highlights/...)...',
    canonicalPath: '/instagram/highlights-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Instagram', path: '/instagram/video-downloader' },
      { name: 'Highlights Downloader', path: '/instagram/highlights-downloader' },
    ],
    features: [
      { icon: 'Film', title: 'Full Highlight Reels', desc: 'Download pinned profile highlights in crystal-clear MP4 video.' },
      { icon: 'Download', title: 'Batch Extraction', desc: 'Select individual stories from within the highlight folder.' },
    ],
    faqs: [
      { question: 'How do I download Instagram highlights?', answer: 'Copy the highlight URL from the user profile, paste it into the box, and choose which highlight clip to save.' },
    ],
  },

  // ==========================================
  // TERABOX LANDING PAGES
  // ==========================================
  'terabox-video': {
    path: '/terabox/video-downloader',
    alternatePaths: ['/terabox', '/terabox/video'],
    pageView: 'terabox',
    platform: 'terabox',
    category: 'TeraBox',
    shortName: 'Video Downloader',
    h1Title: 'TeraBox Video Downloader',
    h2Subtitle: 'Bypass TeraBox speed limits and app login to download videos directly in HD MP4.',
    badge: 'TeraBox Direct Video Stream',
    seoTitle: 'TeraBox Video Downloader — Fast Direct Link Bypass HD MP4 | Social Downloads',
    seoDescription: 'Download TeraBox video files directly without downloading the TeraBox app or logging in. High speed cloud video downloader.',
    keywords: ['terabox video download', 'terabox video downloader', 'terabox direct download link', 'terabox bypass online', 'download terabox link'],
    inputPlaceholder: 'Paste TeraBox video link (e.g. https://terabox.com/s/... or 1024tera.com/...)',
    canonicalPath: '/terabox/video-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'TeraBox', path: '/terabox/video-downloader' },
      { name: 'Video Downloader', path: '/terabox/video-downloader' },
    ],
    features: [
      { icon: 'Zap', title: 'No TeraBox App Required', desc: 'Bypass annoying "Open in TeraBox App" popups and stream direct.' },
      { icon: 'HardDrive', title: 'High Speed Direct Buffer', desc: 'Download large video files at unthrottled maximum network bandwidth.' },
      { icon: 'ShieldCheck', title: 'Supports All TeraBox Domains', desc: 'Works with 1024tera, nephobox, 4funbox, freeterabox, mirrobox & terasharelink.' },
    ],
    faqs: [
      { question: 'Can I download TeraBox videos without installing TeraBox app?', answer: 'Yes! Social Downloads parses the shared cloud link and provides direct MP4 download links without requiring any app or account login.' },
      { question: 'Which TeraBox domains are supported?', answer: 'We support terabox.com, 1024tera.com, freeterabox.com, teraboxapp.com, nephobox.com, 4funbox.com, mirrobox.com, momerybox.com, and terasharelink.com.' },
    ],
  },

  'terabox-file': {
    path: '/terabox/file-downloader',
    alternatePaths: ['/terabox/file', '/terabox/files'],
    pageView: 'terabox',
    platform: 'terabox',
    category: 'TeraBox',
    shortName: 'File Downloader',
    h1Title: 'TeraBox File Downloader',
    h2Subtitle: 'Direct link generator for TeraBox files, documents, archives (ZIP/RAR), and media.',
    badge: 'TeraBox Cloud File Bypass',
    seoTitle: 'TeraBox File Downloader — Direct High Speed File Link Generator | Social Downloads',
    seoDescription: 'Download TeraBox files, ZIPs, APKs, documents, and videos directly at full speed. Fast TeraBox link bypass tool without registration.',
    keywords: ['terabox file download', 'terabox file downloader', 'terabox direct link generator', 'terabox zip download', 'terabox link bypasser'],
    inputPlaceholder: 'Paste TeraBox shared file link to generate instant direct download...',
    canonicalPath: '/terabox/file-downloader',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'TeraBox', path: '/terabox/video-downloader' },
      { name: 'File Downloader', path: '/terabox/file-downloader' },
    ],
    features: [
      { icon: 'HardDrive', title: 'Direct File Link Extraction', desc: 'Converts shared cloud preview links into direct downloadable binary files.' },
      { icon: 'Zap', title: 'Fast Cloud Proxy', desc: 'No speed caps or countdown wait timers.' },
    ],
    faqs: [
      { question: 'Can I download any file format from TeraBox?', answer: 'Yes, our engine extracts videos, ZIP archives, photos, PDFs, and generic files shared through TeraBox links.' },
    ],
  },
};

// Helper to resolve current path or alias to SeoRouteConfig
export function matchRouteFromPath(pathname: string): SeoRouteConfig {
  const normalized = pathname.toLowerCase().trim().replace(/\/+$/, '') || '/';

  for (const key of Object.keys(SEO_ROUTES)) {
    const route = SEO_ROUTES[key];
    if (route.path === normalized) {
      return route;
    }
    if (route.alternatePaths && route.alternatePaths.some((p) => p === normalized)) {
      return route;
    }
  }

  // Fallback match by prefix
  if (normalized.startsWith('/youtube')) {
    if (normalized.includes('short')) return SEO_ROUTES['youtube-shorts'];
    if (normalized.includes('thumb')) return SEO_ROUTES['youtube-thumbnail'];
    return SEO_ROUTES['youtube-video'];
  }

  if (normalized.startsWith('/instagram')) {
    if (normalized.includes('reel')) return SEO_ROUTES['instagram-reels'];
    if (normalized.includes('photo')) return SEO_ROUTES['instagram-photo'];
    if (normalized.includes('dp') || normalized.includes('profile')) return SEO_ROUTES['instagram-dp'];
    if (normalized.includes('story') || normalized.includes('stories')) return SEO_ROUTES['instagram-stories'];
    if (normalized.includes('highlight')) return SEO_ROUTES['instagram-highlights'];
    return SEO_ROUTES['instagram-video'];
  }

  if (normalized.startsWith('/terabox') || normalized.startsWith('/1024tera')) {
    if (normalized.includes('file')) return SEO_ROUTES['terabox-file'];
    return SEO_ROUTES['terabox-video'];
  }

  return SEO_ROUTES.home;
}

// Helper to resolve route config by PageView state
export function matchRouteFromView(view: PageView): SeoRouteConfig {
  switch (view) {
    case 'youtube':
      return SEO_ROUTES['youtube-video'];
    case 'shorts':
      return SEO_ROUTES['youtube-shorts'];
    case 'thumbnail':
      return SEO_ROUTES['youtube-thumbnail'];
    case 'instagram':
      return SEO_ROUTES['instagram-video'];
    case 'reels':
      return SEO_ROUTES['instagram-reels'];
    case 'photo':
      return SEO_ROUTES['instagram-photo'];
    case 'dp':
      return SEO_ROUTES['instagram-dp'];
    case 'stories':
      return SEO_ROUTES['instagram-stories'];
    case 'highlights':
      return SEO_ROUTES['instagram-highlights'];
    case 'terabox':
      return SEO_ROUTES['terabox-video'];
    case 'file':
      return SEO_ROUTES['terabox-file'];
    case 'home':
    default:
      return SEO_ROUTES.home;
  }
}

export const SEO_LANDING_PAGES = Object.values(SEO_ROUTES);

// Update browser document head dynamically for SEO
export function applySeoMetadata(route: SeoRouteConfig) {
  if (typeof document === 'undefined') return;

  // Title
  document.title = route.seoTitle;

  // Meta Description
  let descMeta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.appendChild(descMeta);
  }
  descMeta.content = route.seoDescription;

  // Meta Keywords
  let kwMeta = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
  if (!kwMeta) {
    kwMeta = document.createElement('meta');
    kwMeta.name = 'keywords';
    document.head.appendChild(kwMeta);
  }
  kwMeta.content = route.keywords.join(', ');

  // Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = `https://socialdownloads.com${route.canonicalPath}`;

  // OpenGraph Tags
  const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null;
  if (ogTitle) ogTitle.content = route.seoTitle;

  const ogDesc = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null;
  if (ogDesc) ogDesc.content = route.seoDescription;

  const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
  if (ogUrl) ogUrl.content = `https://socialdownloads.com${route.canonicalPath}`;

  // Structured JSON-LD Data for this specific landing page
  let scriptLd = document.getElementById('seo-dynamic-jsonld') as HTMLScriptElement | null;
  if (!scriptLd) {
    scriptLd = document.createElement('script');
    scriptLd.id = 'seo-dynamic-jsonld';
    scriptLd.type = 'application/ld+json';
    document.head.appendChild(scriptLd);
  }

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: route.breadcrumbs.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: `https://socialdownloads.com${b.path}`,
    })),
  };

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: route.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `https://socialdownloads.com${route.canonicalPath}#webpage`,
        url: `https://socialdownloads.com${route.canonicalPath}`,
        name: route.seoTitle,
        description: route.seoDescription,
        breadcrumb: breadcrumbList,
      },
      breadcrumbList,
      faqSchema,
    ],
  };

  scriptLd.textContent = JSON.stringify(schemaData);
}
