// Turn any YouTube/Vimeo link into a proper embed URL that keeps the
// provider's NATIVE player — so the viewer gets the quality (gear) menu,
// captions/subtitles (CC), fullscreen, etc. Returns null for non-embeddable URLs.

export function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return u.pathname.slice(1) || null;
    if (host.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "v") return parts[1] ?? null;
    }
  } catch {
    /* not a URL */
  }
  return null;
}

function getVimeoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.replace(/^www\./, "").endsWith("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return id;
    }
  } catch {
    /* ignore */
  }
  return null;
}

/** Embed URL with native controls, captions on, quality selectable by the viewer. */
export function getVideoEmbed(url?: string | null): string | null {
  if (!url) return null;

  const yt = getYouTubeId(url);
  if (yt) {
    const params = new URLSearchParams({
      rel: "0", // don't show unrelated channels' videos
      modestbranding: "1",
      cc_load_policy: "1", // show captions by default when available
      playsinline: "1",
    });
    // preserve a start time if the link had ?t= / &start=
    try {
      const u = new URL(url);
      const t = u.searchParams.get("start") || u.searchParams.get("t");
      if (t) params.set("start", String(parseInt(t, 10) || 0));
    } catch {
      /* ignore */
    }
    return `https://www.youtube-nocookie.com/embed/${yt}?${params.toString()}`;
  }

  const vimeo = getVimeoId(url);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}?title=0&byline=0&portrait=0`;

  return null;
}

/** A poster image for a YouTube link (used when no custom thumbnail is set). */
export function getVideoThumbnail(url?: string | null): string | null {
  const yt = getVideoEmbedId(url);
  return yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null;
}

function getVideoEmbedId(url?: string | null): string | null {
  return url ? getYouTubeId(url) : null;
}

/** Is this item a playable video (file, or a YouTube/Vimeo link)? */
export function isVideoItem(item: {
  type?: string;
  mediaUrl?: string | null;
  externalUrl?: string | null;
}): boolean {
  if (item.type === "VIDEO" || item.type === "REEL") return true;
  if (item.mediaUrl && /\.(mp4|webm|mov)(\?|$)/i.test(item.mediaUrl)) return true;
  if (getVideoEmbed(item.externalUrl) || getVideoEmbed(item.mediaUrl)) return true;
  return false;
}
