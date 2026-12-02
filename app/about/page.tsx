import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";

export const metadata: Metadata = {
  title: "About",
  description: "ECHO BOOTHS — premium photo booths and event technology in the UAE, founded by Vijay Ingle and Abdulrehman in 2025.",
};

const values = [
  ["Premium Quality", "We believe excellence is in the details. We strive to deliver premium booths, reliable technology, exceptional presentation, and experiences that meet the highest standards."],
  ["Innovation", "We continuously explore new technologies, ideas, and creative possibilities to bring fresh and exciting experiences to the event industry."],
  ["Exceptional Service", "From the first enquiry to the final execution, we aim to provide a seamless, professional, and dependable experience for every client."],
  ["Creativity", "We believe every event is an opportunity to create something unique. We embrace new concepts, customisation, and creative solutions that make each activation stand out."],
  ["Client Satisfaction", "Our success is not measured only by the events we execute, but by the trust we earn and the satisfaction of the clients we serve."],
  ["Integrity & Reliability", "We value honest communication, professionalism, accountability, and delivering on our commitments."],
];

function Chapter({ number, label, title, children }: { number: string; label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="about-chapter">
      <Reveal className="about-chapter-head"><span className="eyebrow">{number} — {label}</span><h2>{title}</h2></Reveal>
      <Reveal className="about-chapter-body" delay={0.08}>{children}</Reveal>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="hero-photo" aria-hidden="true"><ParallaxImage src="/hero-booth-about.png" alt="" speed={14} /></div>
        <div><span className="eyebrow">About ECHO BOOTHS</span><h1>Built on passion.<br/>Driven by innovation.<br/><em>Committed to excellence.</em></h1></div>
        <p>ECHO BOOTHS creates premium photo booths, interactive entertainment and event technology experiences across the UAE.</p>
        <span className="page-number">A / 01</span>
      </section>

      <Chapter number="01" label="Our Story" title={<>Every great brand begins with <em>a vision.</em></>}>
        <p>Every great brand begins with a vision. Ours began with a passion for events, creativity, technology, and the belief that ordinary moments can become extraordinary experiences.</p>
        <p>With seven years of personal experience in the event industry, our founder, Vijay Ingle, developed a deep understanding of what makes an event memorable—not just its setup, but the experiences, emotions, and moments people take home with them.</p>
        <p>Driven by the ambition to build something of his own, Vijay joined hands with Abdulrehman, and in March 2025, they founded ECHO Tech Events. What began as a vision to bring innovative event experiences to the UAE became the foundation of a bigger ambition.</p>
        <p>ECHO Booths was born from that vision—a dedicated brand focused on premium photo booths, interactive entertainment, event technology, and creating experiences that bring people together.</p>
        <p>Today, we continue to build our journey with creativity, determination, and a vision to become a leading name in the event industry.</p>
      </Chapter>

      <section className="about-image-band">
        <ParallaxImage src="/classic-booth/classic-booth-shot-1.webp" alt="ECHO BOOTHS classic photobooth at a delivered outdoor event" speed={12} />
        <div><span>Founded March 2025</span><span>UAE based</span><span>Experience led</span></div>
      </section>

      <Chapter number="02" label="What We Do" title={<>Experiences people <em>remember.</em></>}>
        <p>We specialise in creating engaging, interactive, and premium experiences for events of every kind.</p>
        <p>From corporate events, exhibitions, brand activations, product launches, and festivals to weddings and private celebrations, we bring together technology, entertainment, and creativity to make every occasion more memorable.</p>
        <p>Our experiences go beyond capturing photographs. We create opportunities for people to interact, express themselves, have fun, and connect with brands in meaningful ways.</p>
        <p>Through innovative photo booths, immersive video experiences, AI-powered activations, and customised interactive solutions, we help transform events into experiences people remember.</p>
      </Chapter>

      <section className="about-statement">
        <Reveal>
          <span className="eyebrow dark">03 — Our Purpose</span>
          <p className="big-statement">It should create excitement. It should encourage interaction. It should <em>bring people together.</em></p>
        </Reveal>
        <div className="statement-aside">
          <p>We believe event entertainment should be more than just equipment placed at a venue. It should create excitement. It should encourage interaction. It should bring people together. And most importantly, it should leave guests with something worth remembering.</p>
          <p>Our purpose is to transform ordinary event moments into extraordinary experiences through the perfect combination of innovation, creativity, technology, and professional execution.</p>
          <p>Every event is different, every client has a unique vision, and we believe every experience should reflect that.</p>
        </div>
      </section>

      <section className="brand-position">
        <div className="brand-position-copy">
          <span className="eyebrow dark">04 — Our Philosophy</span>
          <h2>Quality<br/><em>above everything.</em></h2>
          <p>Growth means nothing without quality.</p>
          <p>At ECHO Booths, our ambition is not simply to become the biggest company, but to become one of the most trusted and respected names in the event technology industry.</p>
          <p>We are committed to maintaining premium standards in everything we deliver—from the quality, design, and performance of our booths to our service, presentation, team professionalism, and execution.</p>
          <p>We believe our clients deserve more than just a booth. They deserve premium experiences, dependable service, attention to detail, and the confidence that their event is in the right hands.</p>
          <p>As we grow, one thing will never change: our commitment to quality, our clients, and the experience we deliver.</p>
          <blockquote className="about-pullquote">We don’t aim to grow at the cost of quality. We aim to grow because of quality.</blockquote>
        </div>
        <div className="brand-position-visual">
          <ParallaxImage src="/custom-branding/custom-branding-shot-1.webp" alt="Customized branding photobooth delivered by ECHO BOOTHS" speed={8} sizes="50vw" />
          <span>Delivered event</span>
        </div>
      </section>

      <section className="section capability-section">
        <div className="section-heading split-heading"><div><span className="eyebrow">05 — What We Stand For</span><h2>Our<br/>values.</h2></div><p>The standards behind every booth, every activation and every client relationship.</p></div>
        <div className="capability-grid values">{values.map(([title, body], i) => <Reveal className="capability-card" delay={(i % 3) * .06} key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></Reveal>)}</div>
      </section>

      <Chapter number="06" label="Our Vision" title={<>To become No. 1 <em>in the UAE.</em></>}>
        <p>Our vision is to establish ECHO Booths as the UAE’s leading premium photo booth and event technology company—a brand recognised for quality, innovation, creativity, reliability, and exceptional client experiences.</p>
        <p>We aspire to become the first choice for event agencies, corporates, leading brands, venues, and individuals looking for premium event experiences.</p>
        <p>We are not building a business just to be another name in the industry. We are building a brand that aspires to lead it, raise standards, and set new benchmarks for what event technology experiences can be.</p>
      </Chapter>

      <Chapter number="07" label="Our Future" title={<>Beyond <em>the UAE.</em></>}>
        <p>Our ambitions extend beyond the UAE.</p>
        <p>We aim to grow into a stronger organisation with an exceptional team, an expanding range of innovative experiences, advanced technology, and long-term partnerships across the event industry.</p>
        <p>Our roadmap is to strengthen our presence throughout the UAE, establish ECHO Booths as a market-leading brand, and eventually expand into international markets with branches across the world.</p>
        <p>We understand that building something meaningful takes time, consistency, hard work, and the right standards. We are committed to that journey—one event, one experience, and one relationship at a time.</p>
        <p className="about-chapter-close">Our journey has only just begun.</p>
      </Chapter>

      <section className="mini-cta">
        <p>ECHO BOOTHS</p>
        <h2>Make every<br/>moment matter.</h2>
        <Link href="/contact" className="button button-light">Start a conversation <ArrowUpRight /></Link>
        <small className="about-legal">ECHO Booths is a dedicated brand of ECHO Tech Events FZ LLC.</small>
      </section>
    </>
  );
}
