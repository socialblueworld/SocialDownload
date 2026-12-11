const fs = require('fs');

const filePath = 'src/components/MediaResultCard.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const originalFunc = `  const handleDownload = async (opt: DownloadOption) => {
    setDownloadingId(opt.id);

    const safeTitle = item.title.replace(/[/\\\\?%*:|"<>]/g, '_').trim().substring(0, 60) || 'media_file';
    const fileName = \`\${safeTitle}.\${opt.format}\`;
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
  };`;

const replacedFunc = `  const executeDownload = async (opt: DownloadOption) => {
    setDownloadingId(opt.id);

    const safeTitle = item.title.replace(/[/\\\\?%*:|"<>]/g, '_').trim().substring(0, 60) || 'media_file';
    const fileName = \`\${safeTitle}.\${opt.format}\`;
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
  };`;

if (content.includes('const handleDownload = async (opt: DownloadOption) => {')) {
    // Regex based replacement due to escaping issues
    const beforePart = content.split('  const handleDownload = async (opt: DownloadOption) => {')[0];
    const rest = content.split('  const handleDownload = async (opt: DownloadOption) => {')[1];
    const innerSplit = rest.split('  const handleDownloadSlide = async')[1];
    
    // Safety check
    if (innerSplit) {
        fs.writeFileSync(filePath, beforePart + replacedFunc + '\\n\\n  const handleDownloadSlide = async' + innerSplit);
        console.log('Patched handleDownload successfully');
    } else {
        console.error('Could not find handleDownloadSlide separator');
    }
} else {
    console.error('Could not find handleDownload signature');
}
