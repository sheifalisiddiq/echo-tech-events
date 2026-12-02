"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { AutoplayVideo } from "@/components/autoplay-video";
import { DESKTOP_MOTION, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { onEchoReady } from "@/lib/scroll";
import {
  type AboutChapter,
  aboutValues,
  eventTypes,
  futureClose,
  philosophyQuote,
  purposeLines,
} from "@/lib/about-content";

/** Split a sentence into word spans so the scene can light it up word by word. */
function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="aj-word">{word}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function Signature({ chapter }: { chapter: AboutChapter }) {
  switch (chapter.kind) {
    case "story":
      return (
        <div className="aj-facts">
          <div className="aj-fact aj-stamp"><small>Founded</small><b>March 2025</b></div>
          <div className="aj-fact"><small>Years in events</small><b><span className="aj-count">07</span></b></div>
          <div className="aj-fact aj-founders"><small>Founders</small><b><span className="aj-founder l">Vijay Ingle</span> <i>×</i> <span className="aj-founder r">Abdulrehman</span></b></div>
        </div>
      );
    case "services":
      return (
        <div className="aj-rail" aria-hidden="true">
          <div className="aj-rail-track">
            {[...eventTypes, ...eventTypes].map((type, i) => <span key={i}>{type}</span>)}
          </div>
        </div>
      );
    case "purpose":
      return (
        <div className="aj-purpose">
          {purposeLines.map((line, i) => <p key={line} className={`aj-purpose-line${i === purposeLines.length - 1 ? " is-last" : ""}`}>{line}</p>)}
        </div>
      );
    case "philosophy":
      return (
        <blockquote className="aj-quote">
          <span className="a">{philosophyQuote[0]}</span>
          <span className="b">{philosophyQuote[1]}</span>
        </blockquote>
      );
    case "values":
      return (
        <div className="aj-values">
          <div className="aj-values-track">
            {aboutValues.map(([title, body], i) => (
              <article className="aj-value" key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      );
    case "vision":
      return <div className="aj-no1" aria-hidden="true">No.1</div>;
    case "future":
      return (
        <>
          <div className="aj-map" aria-hidden="true">
            {[["50%", "52%"], ["44%", "38%"], ["62%", "30%"], ["30%", "60%"], ["74%", "58%"], ["20%", "34%"], ["84%", "40%"]].map(([x, y], i) => (
              <i key={i} style={{ left: x, top: y, animationDelay: `${i * 0.35}s` }} className={i === 0 ? "home" : ""} />
            ))}
          </div>
          <p className="aj-close">
            {futureClose.split(" ").map((word, w, all) => (
              <span key={w}>
                <span className="aj-cword">{word.split("").map((ch, i) => <span className="aj-char" key={i}>{ch}</span>)}</span>
                {w < all.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </>
      );
  }
}

function Scene({ chapter, index, total }: { chapter: AboutChapter; index: number; total: number }) {
  const steps = 3 + chapter.body.length + (chapter.kind === "values" ? 4 : 0) + (chapter.kind === "purpose" ? 2 : 0);
  return (
    <section
      className="aj-scene"
      id={chapter.id}
      data-kind={chapter.kind}
      data-index={index}
      data-chapter={chapter.label}
      style={{ "--steps": steps } as React.CSSProperties}
    >
      <div className="aj-sticky">
        <div className="aj-scene-bg" aria-hidden="true">
          <Image src={chapter.poster} alt="" fill sizes="100vw" />
        </div>
        <div className="aj-content">
          <header className="aj-head">
            <span className="aj-num" aria-hidden="true">{chapter.number}</span>
            <span className="aj-label">{chapter.number} / {String(total).padStart(2, "0")} — {chapter.label}</span>
            <h2 className="aj-title">
              <span className="aj-line"><span>{chapter.title[0]}</span></span>{" "}
              <span className="aj-line"><em>{chapter.title[1]}</em></span>
            </h2>
          </header>
          <div className="aj-copy">
            <p className="aj-lead"><Words text={chapter.lead} /></p>
            {chapter.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <div className="aj-inline-video">
            <AutoplayVideo video={{ src: chapter.video, poster: chapter.poster, width: 720, height: 1280, title: `${chapter.label} — ECHO BOOTHS footage` }} />
          </div>
        </div>
        <Signature chapter={chapter} />
      </div>
    </section>
  );
}

/** Build the scrubbed timeline for one scene (desktop, full motion only). */
function buildScene(scene: HTMLElement) {
  const kind = scene.dataset.kind;
  const q = gsap.utils.selector(scene);
  const tl = gsap.timeline({
    defaults: { ease: "power2.out", duration: 1 },
    scrollTrigger: { trigger: scene, start: "top 60%", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: kind === "values" },
  });

  // Purpose opens on its three statements, full screen, before the chapter heading arrives.
  if (kind === "purpose") {
    const lines = q(".aj-purpose-line");
    tl.fromTo(q(".aj-content"), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0);
    lines.forEach((line, i) => {
      tl.fromTo(line, { opacity: 0, scale: 1.25, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1 });
      if (i < lines.length - 1) tl.to(line, { opacity: 0, scale: 0.9, filter: "blur(10px)", duration: 0.8 }, "+=0.4");
    });
    tl.to(q(".aj-purpose"), { opacity: 0, yPercent: -30, duration: 0.9 }, "+=0.6").to(q(".aj-content"), { autoAlpha: 1, duration: 0.3 }, "<0.5");
  }

  tl.fromTo(q(".aj-num"), { clipPath: "inset(0 100% 0 0)", opacity: 0.2 }, { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.2 }, kind === "purpose" ? "<" : 0)
    .fromTo(q(".aj-label"), { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, "<0.2")
    .fromTo(q(".aj-line > *"), { yPercent: 110 }, { yPercent: 0, stagger: 0.25 }, "<0.1");

  // Lead sentence lights up word by word.
  tl.fromTo(q(".aj-lead .aj-word"), { opacity: 0.14 }, { opacity: 1, stagger: 0.04, duration: 0.3, ease: "none" });

  // Body paragraphs play like subtitles: the lead, then each paragraph, cross-fade in one place.
  const paras = [q(".aj-lead")[0], ...q(".aj-copy > p:not(.aj-lead)")];
  paras.forEach((p, i) => {
    if (i === 0) return;
    const prev = paras[i - 1];
    tl.to(prev, { opacity: 0, y: -24, filter: "blur(6px)", duration: 0.6 }, "+=0.5")
      .fromTo(p, { opacity: 0, y: 30, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 }, "<0.25");
  });

  if (kind === "story") {
    const counter = { v: 0 };
    const count = q(".aj-count")[0];
    tl.fromTo(q(".aj-fact"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.25 }, 1.2)
      .fromTo(q(".aj-stamp b"), { scale: 1.8, opacity: 0, rotate: -8 }, { scale: 1, opacity: 1, rotate: -3, ease: "back.out(2)" }, "<")
      .fromTo(counter, { v: 0 }, { v: 7, duration: 1.4, ease: "none", onUpdate: () => { if (count) count.textContent = String(Math.round(counter.v)).padStart(2, "0"); } }, "<0.3")
      .fromTo(q(".aj-founder.l"), { x: "-30vw", opacity: 0 }, { x: 0, opacity: 1 }, "<0.4")
      .fromTo(q(".aj-founder.r"), { x: "30vw", opacity: 0 }, { x: 0, opacity: 1 }, "<");
  }

  if (kind === "services") {
    tl.fromTo(q(".aj-rail-track"), { xPercent: 5 }, { xPercent: -45, ease: "none", duration: tl.duration() }, 0);
  }

  if (kind === "philosophy") {
    tl.fromTo(q(".aj-quote"), { borderLeftColor: "rgba(25,227,255,0)" }, { borderLeftColor: "rgba(25,227,255,1)", duration: 1.2 }, "+=0.3")
      .fromTo(q(".aj-quote .a"), { x: "-45vw", opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "<")
      .fromTo(q(".aj-quote .b"), { x: "45vw", opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "<");
  }

  if (kind === "values") {
    const track = q(".aj-values-track")[0];
    tl.fromTo(q(".aj-value"), { opacity: 0, y: 60, rotateY: -18 }, { opacity: 1, y: 0, rotateY: 0, stagger: 0.12 }, "-=0.4")
      .to(track, { x: () => -Math.max(0, track.scrollWidth - window.innerWidth * 0.9), ease: "none", duration: 4 });
  }

  if (kind === "vision") {
    tl.fromTo(q(".aj-no1"), { scale: 2.6, opacity: 0, filter: "blur(24px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 2 }, 0.4)
      .fromTo(scene.querySelector(".aj-title em"), { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 1 }, "<0.8");
  }

  if (kind === "future") {
    tl.fromTo(q(".aj-map"), { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 1.5 }, 0.5)
      .to(q(".aj-copy"), { opacity: 0, y: -30, duration: 0.6 }, "+=0.4")
      .fromTo(q(".aj-char"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.2 }, "<0.2")
      .to({}, { duration: 0.8 });
    return tl;
  }

  // Hold, then the scene's content lifts away as the next chapter takes over.
  tl.to(q(".aj-content, .aj-facts, .aj-quote, .aj-values, .aj-purpose, .aj-no1, .aj-rail"), { opacity: 0, y: -50, duration: 0.8, stagger: 0 }, "+=0.6");
  return tl;
}

export function AboutJourney({ chapters }: { chapters: readonly AboutChapter[] }) {
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [ready, setReady] = useState(false);
  const [cinema, setCinema] = useState(false);

  useEffect(() => onEchoReady(() => setReady(true)), []);

  // Only the active chapter's footage plays on the stage.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (cinema && i === active) video.play().catch(() => {});
      else video.pause();
    });
  }, [active, cinema]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const scenes = gsap.utils.toArray<HTMLElement>(".aj-scene", el);

      const toggles = scenes.map((scene, i) =>
        ScrollTrigger.create({
          trigger: scene,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => { if (self.isActive) setActive(i); },
        }),
      );
      const outside = ScrollTrigger.create({
        trigger: el.querySelector(".aj-journey"),
        start: "top 55%",
        end: "bottom 45%",
        onLeave: () => setActive(-1),
        onLeaveBack: () => setActive(-1),
        onUpdate: (self) => {
          const fill = el.querySelector<HTMLElement>(".aj-hud-fill");
          if (fill) gsap.set(fill, { scaleY: self.progress });
        },
      });

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        setCinema(true);
        const intro = el.querySelector<HTMLElement>(".aj-intro");
        const $ = gsap.utils.selector(el);
        const introTl = gsap.timeline({
          scrollTrigger: { trigger: intro, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        introTl
          .to($(".aj-intro-copy"), { opacity: 0, y: -80, duration: 1 }, 0)
          .fromTo($(".aj-intro-media"), { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: "inset(16% 34% 16% 34% round 28px)", duration: 1.6, ease: "power2.inOut" }, 0.2)
          .fromTo($(".aj-intro-zoom"), { scale: 1 }, { scale: 1.25, duration: 1.6 }, 0.2)
          .fromTo($(".aj-intro-next"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 1.1)
          .to($(".aj-intro-media"), { opacity: 0, duration: 0.6 }, 1.8);

        const timelines = scenes.map(buildScene);
        return () => {
          setCinema(false);
          introTl.scrollTrigger?.kill();
          introTl.kill();
          timelines.forEach((tl) => { tl.scrollTrigger?.kill(); tl.kill(); });
        };
      });

      return () => {
        mm.revert();
        toggles.forEach((t) => t.kill());
        outside.kill();
      };
    },
    { scope: root },
  );

  const current = chapters[active];

  return (
    <div className="aj" ref={root} data-ready={ready}>
      <section className="aj-intro" data-chapter="Prologue">
        <div className="aj-intro-sticky">
          <div className="aj-intro-media" aria-hidden="true">
            <div className="aj-intro-zoom">
              <Image src="/hero-booth-about.png" alt="" fill priority sizes="100vw" />
            </div>
          </div>
          <div className="aj-intro-copy">
            <span className="eyebrow">About ECHO BOOTHS — a journey in seven chapters</span>
            <h1>
              <span className="aj-iline"><span>Built on passion.</span></span>
              <span className="aj-iline"><span>Driven by innovation.</span></span>
              <span className="aj-iline"><em>Committed to excellence.</em></span>
            </h1>
            <p>ECHO BOOTHS creates premium photo booths, interactive entertainment and event technology experiences across the UAE.</p>
            <a className="aj-cue" href={`#${chapters[0].id}`}><span>Scroll to begin the journey</span><ArrowDown /></a>
          </div>
          <p className="aj-intro-next" aria-hidden="true">Chapter 01 — Our Story</p>
        </div>
      </section>

      <div className="aj-journey">
        <div className="aj-stage" aria-hidden="true" data-kind={current?.kind ?? "none"}>
          {chapters.map((c, i) => (
            <div className="aj-stage-bg" data-on={i === active} key={c.id}>
              <Image src={c.poster} alt="" fill sizes="40vw" />
            </div>
          ))}
          <div className="aj-vignette" />
          <div className="aj-frame">
            {chapters.map((c, i) => (
              <video
                key={c.id}
                ref={(node) => { videos.current[i] = node; }}
                data-on={i === active}
                src={c.video}
                poster={c.poster}
                muted
                loop
                playsInline
                preload="none"
              />
            ))}
            <span className="aj-frame-tag">{current ? `REC · ${current.label}` : "REC"}</span>
          </div>
          <div className="aj-letterbox top" />
          <div className="aj-letterbox bottom" />
        </div>

        <div className="aj-hud" aria-hidden="true" data-on={active >= 0}>
          <div className="aj-hud-rail"><span className="aj-hud-fill" /></div>
          <div className="aj-hud-count">
            <b key={active}>{current?.number ?? "00"}</b>
            <span>/ {String(chapters.length).padStart(2, "0")}</span>
          </div>
        </div>

        {chapters.map((chapter, i) => <Scene chapter={chapter} index={i} total={chapters.length} key={chapter.id} />)}
      </div>
    </div>
  );
}
