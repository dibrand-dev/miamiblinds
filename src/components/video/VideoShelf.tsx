/* eslint-disable @next/next/no-img-element -- YouTube thumbnails are loaded from i.ytimg.com on purpose */
"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { SOCIAL } from "@/config/site";
import { formatDuration, thumbUrl, watchUrl } from "@/lib/youtube-shared";
import type { PublicVideo } from "@/lib/content";
import "./video-shelf.css";

const PER_PAGE = 9;
const PlayMark = () => (
  <span className="vs-play" aria-hidden="true">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
  </span>
);
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
const ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";
const oneLine = (s: string, max: number) => { const t = s.replace(/\s+/g, " ").trim(); return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t; };

function Frame({ v, dur }: { v: PublicVideo; dur?: boolean }) {
  return (
    <span className="vs-frame">
      {v.short ? (
        <>
          <span className="vs-back" />
          <span className="vs-vthumb"><img className="vs-img" src={thumbUrl(v.id)} alt="" loading="lazy" /></span>
        </>
      ) : (
        <img className="vs-img" src={thumbUrl(v.id)} alt="" loading="lazy" />
      )}
      <PlayMark />
      {dur && v.seconds ? <span className="vf-dur">{formatDuration(v.seconds)}</span> : null}
    </span>
  );
}

/** Homepage block: one large video plus a short shelf. Plays in place, nothing from YouTube loads before the click. */
function Featured({ videos }: { videos: PublicVideo[] }) {
  const [order, setOrder] = useState(() => videos.map((_, i) => i));
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const feat = videos[order[0]!]!;
  const shelf = order.slice(1).map((i) => videos[i]!);
  const solo = videos.length === 1;

  useEffect(() => { if (playing) player.current?.focus(); }, [playing, order]);
  const playShelf = (idx: number) => {
    const at = order.indexOf(idx);
    const next = order.slice();
    if (at > 0) { const t = next[0]!; next[0] = next[at]!; next[at] = t; }
    setOrder(next);
    setPlaying(true);
  };

  return (
    <div className={solo ? "vf-grid vf-solo" : "vf-grid"}>
      <div className="vf-feat">
        <div className="vf-media">
          {!playing ? (
            <button type="button" className="vs-card vf-fbtn" aria-label={`Play video: ${feat.title}`} onClick={() => setPlaying(true)}>
              <Frame v={feat} />
            </button>
          ) : (
            <div ref={player} className="vf-player" tabIndex={-1} role="group" aria-label={`Video player: ${feat.title}`}>
              <iframe className="vf-embed" key={feat.id} src={embed(feat.id)} title={feat.title} allow={ALLOW} allowFullScreen style={{ border: 0, width: "100%", height: "100%" }} />
            </div>
          )}
        </div>
        <div className="vf-cap">
          {feat.category && <span className="vs-cat">{feat.category}</span>}
          <h3 className="vf-title">{feat.title}</h3>
          {feat.description && <p className="vf-line">{oneLine(feat.description, 220)}</p>}
          <span className="vs-sr" role="status" aria-live="polite">{playing ? `Playing: ${feat.title}` : ""}</span>
        </div>
      </div>
      {shelf.length > 0 && (
        <div className="vf-side">
          <h3 className="vf-more">More videos</h3>
          <ul className="vf-shelf">
            {shelf.map((v) => (
              <li key={v.id}>
                <button type="button" className="vs-card vf-card" aria-label={`Play video: ${v.title}${v.seconds ? ` (${formatDuration(v.seconds)})` : ""}`} onClick={() => playShelf(videos.indexOf(v))}>
                  <Frame v={v} dur />
                  <span className="vs-cap">
                    {v.category && <span className="vs-cat">{v.category}</span>}
                    <span className="vs-title">{v.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Projects block: every visible video in a grid, opened in a lightbox. */
function Grid({ videos }: { videos: PublicVideo[] }) {
  const [shown, setShown] = useState(PER_PAGE);
  const [cur, setCur] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const v = cur === null ? null : videos[cur]!;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (cur !== null && !d.open) { d.showModal(); document.documentElement.classList.add("vs-lock"); }
  }, [cur]);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => { document.documentElement.classList.remove("vs-lock"); setCur(null); opener.current?.focus(); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const f = Array.from(d.querySelectorAll<HTMLElement>("button, a[href]")).filter((el) => !(el as HTMLButtonElement).disabled);
      if (!f.length) return;
      const first = f[0]!, last = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => { d.removeEventListener("close", onClose); d.removeEventListener("keydown", onKey); document.documentElement.classList.remove("vs-lock"); };
  }, []);

  const close = () => dlg.current?.close();
  const n = Math.min(shown, videos.length);
  const inW = v?.short ? "min(92vw, 380px)" : "min(92vw, 1080px, calc((100vh - 190px) * 16 / 9))";

  return (
    <>
      <ul className="vs-grid" aria-label="Project videos">
        {videos.slice(0, n).map((x, i) => (
          <li key={x.id}>
            <button type="button" id={`vs-grid-${i}`} className="vs-card" aria-label={`Play video: ${x.title}`} onClick={(e) => { opener.current = e.currentTarget; setCur(i); }}>
              <Frame v={x} />
              <span className="vs-cap">
                {x.category && <span className="vs-cat">{x.category}</span>}
                <span className="vs-title">{x.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="vs-count" aria-live="polite">Showing {n} of {videos.length} videos</p>
      {n < videos.length && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
          <button type="button" className="vs-more" onClick={() => { const before = n; setShown(Math.min(before + PER_PAGE, videos.length)); setTimeout(() => document.getElementById(`vs-grid-${before}`)?.focus(), 0); }}>Load more</button>
        </div>
      )}
      <dialog ref={dlg} className="vs-dlg" aria-labelledby="vs-dlg-t" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {v && (
          <div className="vs-in" style={{ width: inW }}>
            <div className="vs-top">
              <h2 id="vs-dlg-t" className="vs-dt">{v.title}</h2>
              <button type="button" className="vs-x" aria-label="Close video" onClick={close}><Icon name="x" size={20} /></button>
            </div>
            <div className={`vs-player ${v.short ? "vs-player-v" : "vs-player-h"}`} style={v.short ? { width: "min(100%, calc((100vh - 190px) * 9 / 16))", alignSelf: "center" } : undefined}>
              <iframe src={embed(v.id)} title={v.title} allow={ALLOW} allowFullScreen />
            </div>
            <div className="vs-bot">
              <span className="vs-bcat">{v.category}</span>
              <a className="vs-wyt" href={watchUrl(v.id, v.short)} target="_blank" rel="noopener noreferrer"><span className="vs-u">Watch on YouTube</span><span className="vs-sr"> (opens in a new tab)</span><Icon name="arrow-right" size={16} /></a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function VideoShelf({ mode, videos, product }: { mode: "featured" | "grid"; videos: PublicVideo[]; product?: string }) {
  const grid = mode === "grid";
  return (
    <section id={product ? "product-videos" : grid ? "videos" : "watch-our-work"} className="vs-sec" aria-labelledby={product ? "product-videos-h" : grid ? "videos-h" : "watch-our-work-h"}>
      <div className="vs-wrap">
        <div className="vs-head" data-reveal="1">
          <div style={{ maxWidth: 680 }}>
            <div className="vs-eyebrow">{product ? "Videos" : grid ? "Videos" : "Watch Our Work"}</div>
            <h2 id={product ? "product-videos-h" : grid ? "videos-h" : "watch-our-work-h"} className="vs-h2">{product ? `${product} in action.` : grid ? "Project videos" : "See our installations in real homes"}</h2>
            <p className="vs-intro">{product ? `Short videos of our ${product.toLowerCase()} in South Florida homes.` : grid ? "Installs, client stories and product walkthroughs from our YouTube channel." : "Short videos of Miami Blinds shutters and shades in South Florida homes."}</p>
          </div>
        </div>
        {grid ? <Grid videos={videos} /> : <Featured videos={videos} />}
        <div className="vs-links">
          {grid ? (
            <a className="vs-lnk vs-lnk-b" href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer"><span className="vs-u">Subscribe on YouTube</span><span className="vs-sr"> (opens in a new tab)</span></a>
          ) : (
            <a className="vs-lnk vs-lnk-a" href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer"><span className="vs-u">View all videos on YouTube</span><span className="vs-sr"> (opens in a new tab)</span><Icon name="arrow-right" size={16} /></a>
          )}
        </div>
      </div>
    </section>
  );
}
