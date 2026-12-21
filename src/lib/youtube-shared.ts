// Pure helpers, safe to import from client components.
/** Accepts watch, youtu.be and /shorts/ links. Returns the 11-character video id. */
export function parseYoutubeLink(raw: string): { id: string; short: boolean } | null {
  const t = raw.trim();
  if (!t) return null;
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www\.|m\.)/i, "").toLowerCase();
  let id = "";
  let short = false;
  if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0] ?? "";
  else if (host === "youtube.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v") ?? "";
    else {
      const m = u.pathname.match(/^\/shorts\/([^/]+)/);
      if (m) {
        id = m[1] ?? "";
        short = true;
      }
    }
  } else return null;
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? { id, short } : null;
}

export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string, short: boolean) => (short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`);
export const formatDuration = (s: number | null) => (s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "");
