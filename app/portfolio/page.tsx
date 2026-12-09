import { ParallaxImage } from "@/components/parallax-image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClientWork } from "@/components/client-work";
import { type ClientWorkSet, portfolioPreview, workBySlug, workCounts } from "@/lib/client-work";

export const metadata: Metadata = { title: "Portfolio", description: "Explore the visual direction for ECHO BOOTHS projects across corporate, brand, government and private events." };

const booths = Object.entries(workBySlug);
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;
/** What the booth page holds beyond the preview shown here, e.g. "6 clips · 5 photos more". */
const moreOf = (work: ClientWorkSet) => {
  const preview = portfolioPreview(work);
  const v = work.videos.length - preview.videos.length;
  const i = work.images.length - preview.images.length;
  const parts = [v && plural(v, "clip"), i && plural(i, "photo")].filter(Boolean);
  return parts.length ? `${parts.join(" · ")} more` : undefined;
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero portfolio-page-hero">
        <div className="hero-photo" aria-hidden="true"><ParallaxImage src="/hero-booth-portfolio.png" alt="" speed={14} /></div>
        <div><span className="eyebrow">Selected work / Demo direction</span><h1>Experiences,<br/><em>in their element.</em></h1></div>
        <span className="page-number">P / 06</span>
      </section>
      <div className="cases">
        {booths.map(([slug, work], i) => (
          <ClientWork
            key={slug}
            work={portfolioPreview(work)}
            index={i}
            total={booths.length}
            href={`/experiences/${slug}`}
            counts={workCounts(work)}
            more={moreOf(work)}
          />
        ))}
      </div>
      <section className="portfolio-disclosure"><span>Transparency note</span><p>All footage on this page is from delivered client events. No client names, results or testimonials have been invented.</p></section>
      <section className="mini-cta"><p>Picture your event here.</p><h2>Let’s create the<br/>next standout frame.</h2><Link href="/contact" className="button button-light">Start an enquiry <ArrowUpRight /></Link></section>
    </>
  );
}
