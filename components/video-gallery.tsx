"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { ClientImage, ClientVideo } from "@/lib/client-work";
import { justify } from "@/lib/justify";

const sum = (ratios: number[]) => ratios.reduce((a, b) => a + b, 0);
/** Desktop rows add up to a ratio of at least 2.2, or 4.2 for big sets so the page stays a reasonable length. */
const desktopRows = (ratios: number[]) => sum(ratios) / (ratios.length >= 16 ? 4.2 : 2.2);
/** Phone rows are pairs, with extra rows when a set has wide photos. */
const phoneRows = (ratios: number[]) => Math.max(ratios.length / 2, sum(ratios) / 1.4);

/**
 * Every clip, then every photo, of one booth in full-width rows of equal height, uncropped.
 * Clips play muted while on screen; tap one to hear it.
 */
export function MediaGallery({ label, videos, images }: { label: string; videos: ClientVideo[]; images: ClientImage[] }) {
  const [sound, setSound] = useState<number | null>(null);
  const ratios = [...videos, ...images].map(({ width, height }) => width / height);
  const desktop = justify(ratios, desktopRows(ratios));
  const phone = justify(ratios, phoneRows(ratios));
  // The row with the smallest total ratio is the tallest one; CSS caps its height by narrowing the gallery.
  const tallest = desktop.reduce((a, b, i) => (ratios[i] / b.share < a.ratio ? { ratio: ratios[i] / b.share, gaps: b.perRow - 1 } : a), { ratio: Infinity, gaps: 0 });
  const tileStyle = (i: number) =>
    ({
      "--ratio": ratios[i],
      "--share": desktop[i].share,
      "--gaps": desktop[i].perRow - 1,
      "--share-sm": phone[i].share,
      "--gaps-sm": phone[i].perRow - 1,
    }) as CSSProperties;

  return (
    <div className="media-gallery" style={{ "--row-ratio": tallest.ratio, "--row-gaps": tallest.gaps } as CSSProperties}>
      <span className="chapter-tag">{label}</span>
      <div className="media-rows">
        {videos.map((video, i) => (
          <GalleryTile key={video.src} video={video} style={tileStyle(i)} soundOn={sound === i} onToggle={() => setSound((s) => (s === i ? null : i))} />
        ))}
        {images.map((img, n) => {
          const i = videos.length + n;
          const vw = (share: number) => `${Math.ceil(share * 100)}vw`;
          return (
            <figure className="media-tile" key={img.src} style={tileStyle(i)}>
              <Image src={img.src} alt={img.title} width={img.width} height={img.height} sizes={`(max-width: 760px) ${vw(phone[i].share)}, ${vw(desktop[i].share)}`} />
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function GalleryTile({ video, style, soundOn, onToggle }: { video: ClientVideo; style: CSSProperties; soundOn: boolean; onToggle: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);
    if (prefersReduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = !soundOn;
    if (soundOn) el.play().catch(() => {});
  }, [soundOn]);

  return (
    <figure className="media-tile" style={style}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduced}
        aria-label={video.title}
      />
      {!reduced && (
        <button type="button" className="video-sound" onClick={onToggle} aria-pressed={soundOn} aria-label={soundOn ? `Mute ${video.title}` : `Play ${video.title} with sound`}>
          <span>{soundOn ? <Volume2 /> : <VolumeX />}</span>
        </button>
      )}
    </figure>
  );
}
