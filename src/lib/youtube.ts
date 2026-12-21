import { YOUTUBE_CHANNEL_ID } from "@/config/site";
import { parseYoutubeLink } from "@/lib/youtube-shared";

export { parseYoutubeLink };

const UA = "Mozilla/5.0 (compatible; MiamiBlindsSite/1.0)";

export type YtVideo = { id: string; title: string; description: string; published: string | null };

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&");
const tag = (xml: string, name: string) => decode((xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) ?? [])[1] ?? "").trim();

/** Latest uploads from the public channel feed (YouTube returns the newest 15). */
export async function fetchChannelFeed(): Promise<YtVideo[] | null> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`, {
      headers: { "user-agent": UA },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const xml = await res.text();
    return xml
      .split("<entry>")
      .slice(1)
      .map((e) => ({
        id: tag(e, "yt:videoId"),
        title: tag(e, "title"),
        description: tag(e, "media:description").slice(0, 1000),
        published: (tag(e, "published").match(/^\d{4}-\d{2}-\d{2}/) ?? [null])[0],
      }))
      .filter((v) => /^[A-Za-z0-9_-]{11}$/.test(v.id) && v.title);
  } catch {
    return null;
  }
}

/** Best effort: is it a Short, and how long is it. Never throws. */
export async function probeVideo(id: string): Promise<{ short: boolean; seconds: number | null }> {
  let short = false;
  let seconds: number | null = null;
  try {
    // A Short answers 200 at /shorts/ID; a regular video redirects to /watch.
    const r = await fetch(`https://www.youtube.com/shorts/${id}`, { headers: { "user-agent": UA }, redirect: "manual", signal: AbortSignal.timeout(8000), cache: "no-store" });
    short = r.status === 200;
  } catch {}
  try {
    const r = await fetch(`https://www.youtube.com/watch?v=${id}`, { headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }, signal: AbortSignal.timeout(8000), cache: "no-store" });
    const html = await r.text();
    const m = html.match(/"lengthSeconds":"(\d{1,6})"/);
    if (m) seconds = Number(m[1]) || null;
  } catch {}
  return { short, seconds };
}

/** Title for a single link, from the public oEmbed endpoint. */
export async function fetchTitle(id: string): Promise<string | null> {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (!r.ok) return null;
    const j = (await r.json()) as { title?: string };
    return j.title?.trim().slice(0, 200) || null;
  } catch {
    return null;
  }
}
