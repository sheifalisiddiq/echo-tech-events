"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { AutoplayVideo } from "@/components/autoplay-video";
import { gsap, useGSAP } from "@/lib/gsap";
import { workCounts, type ClientWorkSet } from "@/lib/client-work";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  work: ClientWorkSet;
  /** Position in the portfolio list, 0-based. Odd entries mirror the layout. */
  index: number;
  total: number;
  /** Booth page for this set, when it has one. */
  href?: string;
  /** Counts shown in the meta line (the full set, not just the preview). */
  counts?: string;
  /** Footage waiting on the booth page beyond this preview, e.g. "6 clips · 5 photos more". */
  more?: string;
};

/**
 * One delivered booth as an editorial case: title block on one side, a composed strip of
 * clips and a photo on the other. Layout mirrors on alternate entries.
 */
export function ClientWork({ work, index, total, href, counts, more }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        if (!el) return;
        const q = gsap.utils.selector(el);
        gsap.from(q(".case-head > *"), {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
        gsap.fromTo(
          q(".case-tile"),
          { clipPath: "inset(18% 0% 18% 0%)", y: 80, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: q(".case-media")[0], start: "top 80%" },
          },
        );
      });
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        if (!el) return;
        // the middle tile drifts against the scroll for a little depth
        gsap.utils.toArray<HTMLElement>(".case-tile:nth-child(2) .case-inner", el).forEach((inner) => {
          gsap.fromTo(inner, { yPercent: 6 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const tiles = [
    ...work.videos.map((video) => ({ key: video.src, node: <AutoplayVideo video={video} />, label: "Clip" })),
    ...work.images.map((img) => ({
      key: img.src,
      node: <Image src={img.src} alt={img.title} fill sizes="(max-width: 900px) 70vw, 20vw" />,
      label: "Photo",
    })),
  ];

  return (
    <section className="case" data-flip={index % 2 === 1} data-chapter={work.chapter ?? "Selected work"} ref={root}>
      <header className="case-head">
        <span className="case-index">
          {pad(index + 1)}<i> / {pad(total)}</i>
        </span>
        <span className="chapter-tag">Delivered / {work.category}</span>
        <h2>
          {work.title}
          <em> in the wild.</em>
        </h2>
        <p>{work.description}</p>
        <div className="case-meta">
          <span>{counts ?? workCounts(work)}</span>
          {href && (
            <Link href={href} className="button button-light case-more" data-cursor="view">
              View more <ArrowUpRight />
            </Link>
          )}
          {href && more && <span className="case-more-note">{more}</span>}
        </div>
      </header>
      <div className="case-media" style={{ "--n": tiles.length } as React.CSSProperties}>
        {tiles.map((t) => (
          <figure className="case-tile" key={t.key}>
            <div className="case-inner">{t.node}</div>
            <figcaption>{t.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
