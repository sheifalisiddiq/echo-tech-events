"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { HeroCard } from "@/lib/client-work";

export type MoreItem = { slug: string; title: string; counts: string; card: HeroCard };

/** Swipeable row of poster cards linking to the other experience pages. */
export function MoreExperiences({ items }: { items: MoreItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft <= 4;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className="booth-more" aria-labelledby="booth-more-title">
      <div className="more-head">
        <h2 id="booth-more-title">Explore more experiences</h2>
        <div className="more-nav">
          <Link href="/portfolio" className="more-all">View all <ArrowUpRight /></Link>
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous experiences"><ArrowLeft /></button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next experiences"><ArrowRight /></button>
        </div>
      </div>
      <div className="more-track" ref={track}>
        {items.map((item) => <MoreCard key={item.slug} item={item} />)}
      </div>
    </section>
  );
}

function MoreCard({ item: { slug, title, counts, card } }: { item: MoreItem }) {
  // The clip is only mounted (and downloaded) while a mouse is over the card.
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stop = () => {
    setPreview(false);
    setPlaying(false);
  };

  return (
    <Link
      href={`/experiences/${slug}`}
      className="more-card"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPreview(true);
      }}
      onPointerLeave={stop}
    >
      <Image src={card.src} alt="" fill sizes="(max-width: 760px) 44vw, (max-width: 1100px) 29vw, 18vw" style={{ objectPosition: card.focus }} />
      {preview && card.video && (
        <video src={card.video.src} className={playing ? "is-playing" : undefined} onPlaying={() => setPlaying(true)} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <span className="more-arrow" aria-hidden="true"><ArrowUpRight /></span>
      <span className="more-copy"><strong>{title}</strong><small>{counts}</small></span>
    </Link>
  );
}
