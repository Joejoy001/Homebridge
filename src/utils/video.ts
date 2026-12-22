export type ParsedVideo =
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'vimeo'; embedUrl: string }
  | { kind: 'direct'; src: string }
  | { kind: 'none' };

export function parseWalkthroughVideo(rawUrl?: string): ParsedVideo {
  const url = (rawUrl ?? '').trim();
  if (!url) return { kind: 'none' };

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return { kind: 'none' };

    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube standard, shorts, youtu.be, or embed URLs
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0&modestbranding=1`,
        };
      }
      const match = parsed.pathname.match(/^\/(?:embed|shorts)\/([a-zA-Z0-9_-]{6,20})/);
      if (match) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0&modestbranding=1`,
        };
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
        };
      }
    }

    // Vimeo URLs
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const match = parsed.pathname.match(/\/(?:video\/)?(\d{5,14})/);
      if (match) {
        return {
          kind: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${match[1]}?autoplay=1&title=0&byline=0&portrait=0`,
        };
      }
    }

    // Direct video files (MP4 / WebM / MOV / OGG)
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname + parsed.search)) {
      return { kind: 'direct', src: url };
    }

    // Fallback: treat other valid HTTPS video endpoints as direct stream
    return { kind: 'direct', src: url };
  } catch {
    return { kind: 'none' };
  }
}
