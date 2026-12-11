import React, { useState } from 'react';
import {
  Download,
  Play,
  Music,
  Image as ImageIcon,
  Film,
  ExternalLink,
  ShieldCheck,
  HardDrive,
  User,
  Share2,
  RefreshCw,
  Zap,
  FolderCheck,
  Smartphone,
  CheckCircle2,
  Loader2,
  Share,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowDownToLine,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MediaItem, DownloadOption, Language } from '../types';
import { downloadMediaFile, shareFileToDevice, triggerBrowserDirectDownload, DownloadProgress } from '../utils/downloader';
import { getTranslation } from '../locales';

interface MediaResultCardProps {
  item: MediaItem;
  language: Language;
  onOpenQr?: (url: string, title: string) => void;
  onOpenAi?: (text: string, platform: string) => void;
  onReset: () => void;
}

export const MediaResultCard: React.FC<MediaResultCardProps> = ({
  item,
  language,
  onReset,
}) => {
  const t = getTranslation(language);
  const isHindi = language === 'hi';

  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgressMap, setDownloadProgressMap] = useState<Record<string, DownloadProgress>>({});
  const [completedDownloads, setCompletedDownloads] = useState<Record<string, { blob?: Blob; blobUrl?: string; fileName: string }>>({});
  const [showPreviewPlayer, setShowPreviewPlayer] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const carouselSlides = item.carouselSlides || [];
  const isCarousel = item.mediaType === 'carousel' && carouselSlides.length > 0;

  // Trigger offline direct file download
  const executeDownload = async (opt: DownloadOption) => {
    setDownloadingId(opt.id);

    const safeTitle = item.title.replace(/[/\\?%*:|"<>]/g, '_').trim().substring(0, 60) || 'media_file';
    const fileName = `${safeTitle}.${opt.format}`;
    const mimeType = opt.format === 'mp3' ? 'audio/mpeg' : opt.format === 'jpg' ? 'image/jpeg' : 'video/mp4';

    const result = await downloadMediaFile(
      opt.url,
      fileName,
      mimeType,
      (progress) => {
        setDownloadProgressMap((prev) => ({
          ...prev,
          [opt.id]: progress,
        }));
      }
    );

    if (result.success) {
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#fbbf24', '#ec4899', '#6366f1'],
        });
      } catch {
        // ignore
      }

      setCompletedDownloads((prev) => ({
        ...prev,
        [opt.id]: {
          blob: result.blob,
          blobUrl: result.blobUrl,
          fileName,
        },
      }));
    }

    setDownloadingId(null);
  };

  const handleDownload = async (opt: DownloadOption) => {
    setDownloadProgressMap((prev) => {
      const next = { ...prev };
      delete next[opt.id];
      return next;
    });

    if ((window as any).rewardedAd) {
      (window as any).rewardedAd.show({
        onReward: () => {
          executeDownload(opt);
        },
        onCloseEarly: () => {
          setDownloadProgressMap((prev) => ({
            ...prev,
            [opt.id]: {
              percent: 0,
              status: 'error',
              errorMessage: 'Please watch the full ad to unlock your high-speed download.'
            }
          }));
        }
      });
    } else {
      executeDownload(opt);
    }
  };

  const handleDownloadSlide = async (slide: any, idx: number) => {
    const opt: DownloadOption = {
      id: `slide_${slide.id || idx}`,
      quality: slide.type === 'video' ? 'HD Video (MP4)' : 'HD Image (JPG)',
      format: slide.type === 'video' ? 'mp4' : 'jpg',
      size: 'High Resolution',
      url: slide.downloadUrl || slide.url || slide.thumbnail,
      isDirectStream: true,
    };
    await handleDownload(opt);
  };

  const handleDownloadAllSlides = async () => {
    for (let i = 0; i < carouselSlides.length; i++) {
      await handleDownloadSlide(carouselSlides[i], i);
    }
  };

  const handleShareToPhone = async (optId: string) => {
    const completed = completedDownloads[optId];
    if (completed?.blob) {
      await shareFileToDevice(completed.blob, completed.fileName, item.title);
    }
  };

  const getPlatformBadge = () => {
    switch (item.platform) {
      case 'instagram':
        return {
          bg: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
          label: item.contentType === 'dp' ? 'Profile DP (HD)' : item.contentType === 'reel' ? 'Instagram Reel' : 'Instagram Media',
          icon: '📸',
        };
      case 'youtube':
        return {
          bg: 'bg-red-500/20 text-red-300 border-red-500/30',
          label: 'YouTube HD',
          icon: '🔴',
        };
      case 'terabox':
        return {
          bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
          label: 'TeraBox Bypass',
          icon: '📦',
        };
      default:
        return {
          bg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
          label: item.platform.toUpperCase(),
          icon: '⚡',
        };
    }
  };

  const badge = getPlatformBadge();

  const handlePlayVideo = () => {
    if ((window as any).rewardedAd) {
      (window as any).rewardedAd.show({
        purpose: 'play',
        onReward: () => {
          setShowPreviewPlayer(true);
        },
        onCloseEarly: () => {
          setShowPreviewPlayer(true);
        },
      });
    } else {
      setShowPreviewPlayer(true);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="bg-[#0e0c2f]/95 border border-indigo-700/60 rounded-3xl p-4 sm:p-7 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-indigo-800/60">
          <div className="flex items-center gap-2.5">
            <span className={`px-3.5 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5 shadow-sm ${badge.bg}`}>
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </span>
            <span className="text-xs text-emerald-300 flex items-center gap-1 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/30 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Public Media</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="reset-fetch-btn"
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs font-bold transition-all shadow-sm"
              title="Download another"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{isHindi ? 'नया लिंक डालें' : 'New Link'}</span>
            </button>
          </div>
        </div>

        {/* Media Preview & Info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-6 items-start">
          {/* Left: Thumbnail or Carousel */}
          <div className="md:col-span-5 relative group rounded-2xl overflow-hidden bg-indigo-950 border border-indigo-800/80 shadow-inner">
            {isCarousel ? (
              <div className="relative aspect-square sm:aspect-video w-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={carouselSlides[activeSlideIndex]?.thumbnail || carouselSlides[activeSlideIndex]?.url || item.thumbnailUrl}
                  alt={`Slide ${activeSlideIndex + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/75 text-white font-mono text-[11px] backdrop-blur-sm border border-white/20">
                  {activeSlideIndex + 1} / {carouselSlides.length}
                </div>

                {carouselSlides.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : carouselSlides.length - 1))}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveSlideIndex((prev) => (prev < carouselSlides.length - 1 ? prev + 1 : 0))}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            ) : showPreviewPlayer ? (
              <div className={`relative w-full bg-black flex items-center justify-center rounded-2xl overflow-hidden ${item.platform === 'instagram' ? 'min-h-[380px] sm:min-h-[440px] max-h-[500px]' : 'aspect-video'}`}>
                {(() => {
                  const anyBlobOpt = Object.values(completedDownloads).find((c: any) => c.blobUrl) as any;
                  const mp4Opt = item.options.find((o) => o.format === 'mp4');
                  const directUrl = anyBlobOpt?.blobUrl
                    ? anyBlobOpt.blobUrl
                    : mp4Opt?.url 
                    ? `${mp4Opt.url}${mp4Opt.url.includes('?') ? '&' : '?'}stream=1` 
                    : (item.previewUrl?.startsWith('/api') 
                        ? item.previewUrl 
                        : (item.options[0]?.url ? `${item.options[0].url}${item.options[0].url.includes('?') ? '&' : '?'}stream=1` : item.previewUrl));

                  return (
                    <video
                      key={directUrl}
                      src={directUrl}
                      poster={item.thumbnailUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="auto"
                      className="w-full h-full object-contain bg-black"
                    >
                      <source src={directUrl} type="video/mp4" />
                      Your browser does not support HTML5 video playback.
                    </video>
                  );
                })()}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-2 z-30">
                  <button
                    onClick={() => setShowPreviewPlayer(false)}
                    className="px-3 py-1.5 rounded-xl bg-black/85 hover:bg-black text-white text-xs font-bold border border-white/25 backdrop-blur-md transition-all shadow-lg cursor-pointer flex items-center gap-1"
                    title="Close player"
                  >
                    ✕ <span>{isHindi ? 'बंद करें' : 'Close'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative aspect-video sm:aspect-video w-full overflow-hidden bg-indigo-950 flex items-center justify-center">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c2f] via-transparent to-transparent"></div>

                {item.mediaType === 'video' && (
                  <button
                    id="play-preview-btn"
                    onClick={handlePlayVideo}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-indigo-950/40 hover:bg-indigo-950/20 transition-colors group/play gap-2"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 group-hover/play:from-amber-300 group-hover/play:to-amber-400 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-400/50 group-hover/play:scale-110 transition-transform">
                      <Play className="w-6 h-6 ml-0.5 fill-slate-950" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-amber-300 text-xs font-bold border border-amber-400/40 shadow">
                      ▶ {isHindi ? 'वीडियो चलाएं' : 'Watch Video'}
                    </span>
                  </button>
                )}

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-xs text-indigo-200 pointer-events-none">
                  <span className="px-2 py-0.5 rounded-lg bg-indigo-950/90 text-amber-300 font-mono text-[11px] backdrop-blur-sm border border-indigo-700/50">
                    {item.mediaType.toUpperCase()}
                  </span>
                  {item.duration && (
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-950/90 text-white font-mono text-[11px] backdrop-blur-sm border border-indigo-700/50">
                      {item.duration}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Metadata Details */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white line-clamp-2 leading-snug">
                {item.title}
              </h2>

              {item.author && (
                <div className="flex items-center gap-2 mt-2 text-xs sm:text-sm text-indigo-200">
                  <div className="w-5 h-5 rounded-full bg-indigo-900 flex items-center justify-center text-amber-400">
                    <User className="w-3 h-3" />
                  </div>
                  <span className="font-semibold text-white">{item.author.name}</span>
                  {item.author.username && (
                    <span className="text-indigo-300/70">(@{item.author.username})</span>
                  )}
                </div>
              )}

              {item.description && (
                <p className="mt-2.5 text-xs sm:text-sm text-indigo-200/80 line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>

            {/* Carousel Batch Action Bar */}
            {isCarousel && (
              <div className="mt-4 p-3.5 rounded-2xl bg-indigo-900/40 border border-indigo-700/60 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>{carouselSlides.length} items in Carousel</span>
                </div>
                <button
                  onClick={handleDownloadAllSlides}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs shadow hover:scale-105 transition-all"
                >
                  Download All Slides
                </button>
              </div>
            )}

            {/* Quick Share */}
            <div className="mt-4 pt-4 border-t border-indigo-800/60 flex flex-wrap items-center gap-2">
              <button
                id="share-btn"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: item.title, url: item.originalUrl });
                  } else {
                    navigator.clipboard.writeText(item.originalUrl);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 text-indigo-100 text-xs font-semibold border border-indigo-700/50 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <a
                href={item.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 text-indigo-100 text-xs font-semibold border border-indigo-700/50 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Original Post</span>
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Slide Thumbnails Grid if present */}
        {isCarousel && (
          <div className="mt-4 pt-4 border-t border-indigo-800/60">
            <h4 className="text-xs font-bold text-indigo-300 mb-2.5">
              Individual Carousel Slides:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {carouselSlides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-xl overflow-hidden border p-1 bg-indigo-950/80 transition-all ${
                    activeSlideIndex === idx ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-indigo-800'
                  }`}
                >
                  <img
                    src={slide.thumbnail || slide.url}
                    alt={`Slide ${idx + 1}`}
                    className="w-full aspect-square object-cover rounded-lg cursor-pointer"
                    onClick={() => setActiveSlideIndex(idx)}
                  />
                  <div className="mt-1 flex items-center justify-between px-1">
                    <span className="text-[10px] font-bold text-indigo-300 uppercase">
                      {slide.type} #{idx + 1}
                    </span>
                    <button
                      onClick={() => handleDownloadSlide(slide, idx)}
                      className="p-1 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950"
                      title="Download this slide"
                    >
                      <Download className="w-3 h-3 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Standard Download Formats Grid */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <Download className="w-4 h-4 text-amber-400" />
              <span>Select Download Format:</span>
            </h3>
            <span className="text-xs text-indigo-300 font-medium">
              {item.options.length} Formats Available
            </span>
          </div>

          <div className="space-y-3">
            {item.options.map((opt) => {
              const isDownloading = downloadingId === opt.id;
              const progress = downloadProgressMap[opt.id];
              const completed = completedDownloads[opt.id];
              const isAudio = opt.format === 'mp3';
              const isImage = opt.format === 'jpg' || opt.format === 'png';

              return (
                <div
                  key={opt.id}
                  id={`option-${opt.id}`}
                  className="flex flex-col p-3.5 sm:p-4 rounded-2xl bg-[#131138]/90 hover:bg-[#1c1854] border border-indigo-800/70 hover:border-amber-400/50 transition-all gap-3 shadow-md"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isAudio
                            ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30'
                            : isImage
                            ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30'
                            : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        }`}
                      >
                        {isAudio && <Music className="w-5 h-5" />}
                        {isImage && <ImageIcon className="w-5 h-5" />}
                        {!isAudio && !isImage && <Film className="w-5 h-5" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm sm:text-base">
                            {opt.quality}
                          </span>
                          <span className="uppercase text-[10px] font-black px-2 py-0.5 rounded-md bg-indigo-900/80 text-amber-300 border border-indigo-700/60">
                            {opt.format}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-indigo-300/80">
                          {opt.label && <span>{opt.label}</span>}
                          {opt.size && (
                            <>
                              <span>•</span>
                              <span className="text-amber-200/90 font-mono flex items-center gap-1">
                                <HardDrive className="w-3 h-3 text-amber-400/70" />
                                {opt.size}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                      {completed?.blob && (
                        <button
                          onClick={() => handleShareToPhone(opt.id)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all cursor-pointer"
                          title="Save to Gallery"
                        >
                          <Share className="w-3.5 h-3.5" />
                          <span>Save to Gallery</span>
                        </button>
                      )}

                      {!isAudio && !isImage && (
                        <button
                          onClick={() => setShowPreviewPlayer(true)}
                          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 text-indigo-200 hover:text-white border border-indigo-700/60 text-xs font-semibold transition-all cursor-pointer"
                          title="Play preview"
                        >
                          <Play className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                          <span>Play</span>
                        </button>
                      )}

                      <button
                        id={`download-btn-${opt.id}`}
                        onClick={() => handleDownload(opt)}
                        disabled={isDownloading}
                        className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer ${
                          isDownloading
                            ? 'bg-amber-500/30 text-amber-300 border border-amber-400/40 cursor-wait'
                            : completed
                            ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20'
                            : 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 shadow-amber-500/20 hover:scale-105 active:scale-95'
                        }`}
                      >
                        {isDownloading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                            <span>
                              {progress ? `${progress.percent}%` : 'Downloading...'}
                            </span>
                          </>
                        ) : completed ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                            <span>Saved (Re-download)</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 stroke-[2.5]" />
                            <span>Download to Device</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {isDownloading && progress && (
                    <div className="w-full mt-1 bg-indigo-950 rounded-full h-2 overflow-hidden border border-indigo-700/60">
                      <div
                        className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all duration-300 rounded-full"
                        style={{ width: `${progress.percent}%` }}
                      ></div>
                    </div>
                  )}

                  {progress?.status === 'error' && progress.errorMessage && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs">
                      <span>⚠️ {progress.errorMessage}</span>
                      <a
                        href={opt.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 text-xs flex items-center gap-1 shrink-0"
                      >
                        <Download className="w-3 h-3" />
                        <span>Direct Download</span>
                      </a>
                    </div>
                  )}

                  {completed && (
                    <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-200 text-xs">
                      <div className="flex items-center gap-1.5">
                        <FolderCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>
                          ✅ File downloaded and saved to your device Downloads / Gallery.
                        </span>
                      </div>
                      {completed.blobUrl && (
                        <a
                          href={completed.blobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-300 underline font-bold text-[11px] ml-2 shrink-0 hover:text-amber-200"
                        >
                          Play / View
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-[#0b0a24] border border-amber-400/30 text-xs text-indigo-100 flex items-start gap-3 shadow-inner">
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-amber-300 text-xs sm:text-sm">
                {isHindi ? 'फ़ाइल ऑफ़लाइन कैसे देखें?' : 'Offline Storage & Gallery Notice'}
              </div>
              <p className="text-indigo-200/90 text-[11px] sm:text-xs leading-relaxed">
                {isHindi
                  ? 'डाउनलोड की गई फाइल आपके फोन के Downloads फोल्डर और गैलरी में सुरक्षित रूप से सेव हो जाती है। इसे आप इंटरनेट के बिना कभी भी चला सकते हैं।'
                  : 'Your download is saved directly to your phone / computer Downloads folder and Video player. It is 100% playable offline without active internet.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
