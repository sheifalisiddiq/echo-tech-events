import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutJourney } from "@/components/about/about-journey";
import { aboutChapters } from "@/lib/about-content";

export const metadata: Metadata = {
  title: "About",
  description: "ECHO BOOTHS — premium photo booths and event technology in the UAE, founded by Vijay Ingle and Abdulrehman Ismail in 2025.",
};

export default function AboutPage() {
  return (
    <>
      <AboutJourney chapters={aboutChapters} />

      <section className="mini-cta aj-cta" id="begin" data-chapter="Begin">
        <p>Your story starts here</p>
        <h2>Make every<br/>moment matter.</h2>
        <Link href="/contact" className="button button-light">Start a conversation <ArrowUpRight /></Link>
        <small className="about-legal">ECHO Booths is a dedicated brand of ECHO Tech Events FZ LLC.</small>
      </section>
    </>
  );
}
