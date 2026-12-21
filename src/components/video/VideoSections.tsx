import { BUSINESS_ID, JsonLd } from "@/lib/jsonld";
import { getVideos, type PublicVideo } from "@/lib/content";
import { thumbUrl } from "@/lib/youtube-shared";
import { VideoShelf } from "./VideoShelf";

const isoDuration = (s: number) => `PT${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}H` : ""}${Math.floor((s % 3600) / 60)}M${s % 60}S`;

function videoLd(v: PublicVideo) {
  return {
    "@type": "VideoObject",
    name: v.title,
    description: v.description || v.title,
    thumbnailUrl: thumbUrl(v.id),
    uploadDate: v.date ?? undefined,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`,
    ...(v.seconds ? { duration: isoDuration(v.seconds) } : {}),
    publisher: { "@id": BUSINESS_ID },
  };
}

/** Homepage "Watch our work": videos marked Featured (horizontal only, up to four). Hidden when there are none. */
export async function HomeVideos() {
  const featured = (await getVideos()).filter((v) => v.featured && !v.short).slice(0, 4);
  if (featured.length === 0) return null;
  return (
    <>
      <VideoShelf mode="featured" videos={featured} />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": featured.map(videoLd) }} />
    </>
  );
}

/** Projects page block: every visible video. Hidden when there are none. */
export async function ProjectsVideos() {
  const all = await getVideos();
  if (all.length === 0) return null;
  return (
    <>
      <VideoShelf mode="grid" videos={all} />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": all.map(videoLd) }} />
    </>
  );
}
