
export type MediaOptions = {
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain' | 'crop' | 'scale-down';
  quality?: number;
  format?: 'webp' | 'avif' | 'auto';
};

export function getOptimizedImageUrl(key: string, options: MediaOptions = {}) {
  const {
    width = 1080,
    height = 1350,
    fit = 'crop',
    quality = 80,
    format = 'auto'
  } = options;

  // In a real app, this would be your Cloudflare Images domain
  // For this prototype, we'll return a simulation or the key itself if it's already a URL
  if (key.startsWith('http')) return key;
  
  return `https://media.r2gram.com/cdn-cgi/image/width=${width},height=${height},fit=${fit},quality=${quality},format=${format}/${key}`;
}

export function getAvatarUrl(key: string) {
  return getOptimizedImageUrl(key, { width: 150, height: 150, fit: 'crop' });
}
