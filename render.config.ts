export const RENDER_PRESETS = {
  // Fast preview (draft quality)
  preview: {
    codec: 'h264' as const,
    crf: 28,
    concurrency: 4,
    imageFormat: 'jpeg' as const,
    jpegQuality: 80,
  },
  // Production YouTube upload
  youtube: {
    codec: 'h264' as const,
    crf: 18,          // High quality
    pixelFormat: 'yuv420p' as const,
    concurrency: 8,
    imageFormat: 'jpeg' as const,
    jpegQuality: 95,
    audioBitrate: '320k',
    videoBitrate: '12M',
  },
  // 4K master
  master: {
    codec: 'h265' as const,
    crf: 15,
    concurrency: 12,
    imageFormat: 'png' as const,
  },
};
