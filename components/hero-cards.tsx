"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, Play } from "lucide-react";
import { AutoplayVideo } from "@/components/autoplay-video";
import type { HeroCard } from "@/lib/client-work";

/** Two stacked hero cards. Clicking the one behind brings it to the front, where its clip plays. */
export function HeroCards({ cards }: { cards: HeroCard[] }) {
  const [front, setFront] = useState(0);
  const back = cards[1 - front];

  return (
    <div className="booth-hero-media">
      {back && (
        <button type="button" className="booth-swap" onClick={() => setFront(1 - front)} data-cursor={back.video ? "play" : "view"} aria-label={`${back.video ? "Play" : "Show"} ${back.title}`}>
          <span>{back.video ? <Play /> : <Eye />}</span>
        </button>
      )}
      {cards.map((card, i) => (
        <div key={card.src} className={i === front ? "booth-card is-lead" : "booth-card is-back"} aria-hidden={i !== front}>
          {card.video ? (
            <AutoplayVideo video={card.video} active={i === front} />
          ) : (
            <Image src={card.src} alt={card.title} fill loading={i ? "lazy" : "eager"} style={{ objectPosition: card.focus }} sizes="(max-width: 900px) 100vw, 28vw" />
          )}
        </div>
      ))}
    </div>
  );
}
