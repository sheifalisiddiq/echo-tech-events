import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { HeroCards } from "@/components/hero-cards";
import { VideoGallery } from "@/components/video-gallery";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { heroCards, workBySlug, workCounts } from "@/lib/client-work";
import { experiences } from "@/lib/data";
import { experienceWhatsAppUrl } from "@/lib/whatsapp";

type PageProps = { params: Promise<{ slug: string }> };

// Only experiences with real footage get a page. Add footage in lib/client-work.ts to add one.
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(workBySlug).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = workBySlug[slug];
  const item = experiences.find((x) => x.slug === slug);
  return work && item ? { title: work.videos.length ? `${item.title} videos` : item.title, description: work.description } : {};
}

export default async function BoothPage({ params }: PageProps) {
  const { slug } = await params;
  const work = workBySlug[slug];
  const item = experiences.find((x) => x.slug === slug);
  if (!work || !item) notFound();

  const others = Object.entries(workBySlug).filter(([key]) => key !== slug);

  const whatsAppHref = experienceWhatsAppUrl(item.title);
  const cards = heroCards(work);
  const { length: clips } = work.videos;
  const galleryLabel = clips > 1 ? `Watch ${clips} videos` : clips ? "Watch the video" : `See ${work.images.length} photos`;

  return (
    <>
      <section className="booth-hero" data-chapter="Selected work">
        <div className="booth-hero-bg" aria-hidden="true">
          <Image src={cards[0].src} alt="" fill loading="eager" sizes="30vw" />
        </div>
        <div className="booth-hero-copy">
          <Link href="/portfolio" className="booth-back"><ArrowLeft /> Portfolio</Link>
          <span className="eyebrow">{work.category} experience / Dubai UAE</span>
          <h1>{item.title}</h1>
          <p>{work.description}</p>
          <div className="booth-hero-cta">
            <a id="booth-whatsapp" href={whatsAppHref} target="_blank" rel="noopener noreferrer" className="wa-button" data-magnetic>
              <span className="wa-badge"><WhatsAppIcon /></span>
              <span className="wa-label"><strong>Ask about {item.shortTitle}</strong><small>Chat with us on WhatsApp</small></span>
            </a>
            <a href="#gallery" className="booth-watch">{galleryLabel} <ArrowDown /></a>
          </div>
        </div>
        <HeroCards key={slug} cards={cards} />
      </section>

      {work.videos.length > 0 && (
        <section id="gallery" className="booth-videos" aria-label={`${item.title} videos`}>
          <VideoGallery videos={work.videos} />
        </section>
      )}

      {work.images.length > 0 && (
        <section id={clips ? undefined : "gallery"} className="client-shots-wrap booth-shots">
          <span className="chapter-tag">{work.imagesLabel ?? "Guest-facing screens"}</span>
          <div className={work.images.length < 4 ? "client-shots is-few" : "client-shots"} style={{ "--n": work.images.length } as React.CSSProperties}>
            {work.images.map((img) => (
              <figure className="client-tile" key={img.src}>
                <Image src={img.src} alt={img.title} width={img.width} height={img.height} sizes="(max-width: 760px) 50vw, 20vw" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="booth-more">
          <span className="chapter-tag">More footage</span>
          <div>
            {others.map(([key, other]) => (
              <Link key={key} href={`/experiences/${key}`} className="text-link light">
                {other.title} · {workCounts(other)} <ArrowUpRight />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mini-cta">
        <p>Bring {item.shortTitle} to your next event.</p>
        <h2>Let’s make the<br />moment yours.</h2>
        <Link href="/contact" className="button button-light">Request a quote <ArrowUpRight /></Link>
      </section>

      <WhatsAppFloat href={whatsAppHref} label={`Ask about ${item.shortTitle} on WhatsApp`} watch="booth-whatsapp" />
    </>
  );
}
