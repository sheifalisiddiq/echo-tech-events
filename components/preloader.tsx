"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/scroll";

/* Lens position inside /brand/echo-booths-full.png (860x384): the "O" of ECHO. */
const LOGO_W = 860;
const LOGO_H = 384;
const LENS_CX = 742 / LOGO_W;
const LENS_CY = 127.5 / LOGO_H;
const LENS_D = 190 / LOGO_W;

const BLADES = 8;
const IRIS_BLADES = 10;

function heroImageReady() {
  return new Promise<void>((resolve) => {
    const img = document.querySelector<HTMLImageElement>(".hero img");
    if (!img || img.complete) return resolve();
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
}

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/* Spiral blade edges drawn over the rainbow iris (viewBox 0..100). */
const irisBlades = Array.from({ length: IRIS_BLADES }, (_, i) => {
  const a = (i / IRIS_BLADES) * Math.PI * 2;
  const p = (r: number, off: number) => `${(50 + r * Math.cos(a + off)).toFixed(2)} ${(50 + r * Math.sin(a + off)).toFixed(2)}`;
  return `M${p(12, 0)} Q${p(32, 0.55)} ${p(50, 1.25)}`;
});

export function Preloader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    const markReady = () => {
      if (html.dataset.echoReady === "1") return;
      html.dataset.echoReady = "1";
      unlockScroll();
      window.dispatchEvent(new Event("echo:ready"));
    };
    const done = () => { if (!cancelled) setGone(true); };

    lockScroll();
    // Safety net: never trap a visitor behind the loader.
    const failsafe = window.setTimeout(() => { markReady(); done(); }, 12000);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const el = <T extends Element = HTMLElement>(s: string) => q(s)[0] as unknown as T;
      const veil = el(".pl-veil");
      const blades = el<SVGSVGElement>(".pl-blades");
      const countEl = el(".pl-num");
      const lens = el(".pl-lens");
      const stage = el(".pl-stage");

      if (reduce) {
        markReady();
        gsap.to(root, { autoAlpha: 0, duration: 0.3, ease: "power2.out", onComplete: done });
        return;
      }

      // Park the lens at the screen centre, larger, before it lands in the logo's "O".
      const centreOffset = () => {
        const s = stage.getBoundingClientRect();
        const l = lens.getBoundingClientRect();
        return {
          x: window.innerWidth / 2 - (l.left + l.width / 2) + (gsap.getProperty(lens, "x") as number),
          y: window.innerHeight / 2 - (l.top + l.height / 2) + (gsap.getProperty(lens, "y") as number) - s.height * 0.04,
        };
      };
      gsap.set(lens, { xPercent: -50, yPercent: -50 });
      const start = centreOffset();
      gsap.set(lens, { x: start.x, y: start.y, scale: 1.7, autoAlpha: 0 });
      gsap.set(q(".pl-logo"), { clipPath: "inset(0% 0% 0% 74%)", autoAlpha: 0 });
      gsap.set(q(".pl-hud > *"), { autoAlpha: 0 });
      gsap.set(q(".pl-af i"), { scale: 1.45 });

      const progress = { p: 0 };
      const render = () => {
        const v = Math.max(1, Math.round(progress.p));
        countEl.textContent = String(v).padStart(3, "0");
        const t = progress.p / 100;
        lens.style.setProperty("--focus", `${(1 - t) * 12}px`);
        lens.style.setProperty("--pupil", `${36 - t * 14}%`);
      };
      render();

      gsap.timeline()
        .to(q(".pl-grid"), { autoAlpha: 1, duration: 0.8 }, 0)
        .fromTo(q(".pl-corner"), { scale: 1.12, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.05 }, 0)
        .to(lens, { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, 0.15)
        .to(q(".pl-hud > *"), { autoAlpha: 1, duration: 0.5, stagger: 0.08 }, 0.35);

      // Autofocus "hunting": the brackets breathe in and out while loading.
      const hunt = gsap.to(q(".pl-af i"), { scale: 1.12, duration: 0.55, ease: "sine.inOut", repeat: -1, yoyo: true });

      const run = async () => {
        const ready = Promise.race([Promise.all([document.fonts?.ready, heroImageReady()]), wait(6000)]);
        await new Promise<void>((resolve) => gsap.to(progress, { p: 100, duration: 3.2, ease: "sine.inOut", onUpdate: render, onComplete: resolve }));
        await ready;
        if (cancelled) return;

        // 1. Focus lock.
        hunt.kill();
        root.classList.add("is-focused");
        await new Promise<void>((resolve) =>
          gsap.timeline({ onComplete: resolve })
            .to(q(".pl-af i"), { scale: 0.94, duration: 0.16, ease: "power2.in" })
            .to(q(".pl-af i"), { scale: 1, duration: 0.3, ease: "back.out(3)" })
        );
        if (cancelled) return;

        // 2. Lens lands in the "O" and the wordmark wipes out of it.
        await new Promise<void>((resolve) =>
          gsap.timeline({ onComplete: resolve })
            .to(q(".pl-hud > *, .pl-grid"), { autoAlpha: 0, duration: 0.4 }, 0)
            .to(lens, { x: 0, y: 0, scale: 1, duration: 1, ease: "expo.inOut" }, 0)
            .set(q(".pl-logo"), { autoAlpha: 1 }, 0.98)
            .to(q(".pl-logo"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "expo.out" }, 1)
            .to(lens, { autoAlpha: 0, duration: 0.4, ease: "power1.out" }, 1.15)
        );
        if (cancelled) return;
        await wait(420);
        if (cancelled) return;

        // 3. Shutter: flash, then an 8-blade iris opens from the lens and reveals the page.
        root.style.pointerEvents = "none";
        markReady();
        const lr = q(".pl-logo")[0].getBoundingClientRect();
        const cx = lr.left + lr.width * LENS_CX;
        const cy = lr.top + lr.height * LENS_CY;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const far = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy));
        const maxR = far / Math.cos(Math.PI / BLADES) + 8;
        blades.setAttribute("viewBox", `0 0 ${w} ${h}`);
        const lines = Array.from(blades.querySelectorAll("line"));
        const rim = blades.querySelector("polygon")!;

        const iris = { r: 0, rot: 0 };
        const applyIris = () => {
          const pts: [number, number][] = [];
          for (let i = 0; i < BLADES; i++) {
            const a = iris.rot + (i / BLADES) * Math.PI * 2;
            pts.push([cx + iris.r * Math.cos(a), cy + iris.r * Math.sin(a)]);
          }
          const poly = pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
          const clip = `path(evenodd, "M0 0H${w}V${h}H0Z M${poly}Z")`;
          veil.style.clipPath = clip;
          veil.style.setProperty("-webkit-clip-path", clip);
          rim.setAttribute("points", pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" "));
          pts.forEach(([x, y], i) => {
            const [nx, ny] = pts[(i + 1) % BLADES];
            const len = Math.hypot(nx - x, ny - y) || 1;
            const ext = far * 2;
            const line = lines[i];
            line.setAttribute("x1", x.toFixed(1));
            line.setAttribute("y1", y.toFixed(1));
            line.setAttribute("x2", (nx + ((nx - x) / len) * ext).toFixed(1));
            line.setAttribute("y2", (ny + ((ny - y) / len) * ext).toFixed(1));
          });
        };
        applyIris();

        gsap.timeline()
          .fromTo(q(".pl-flash"), { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.07, ease: "none" }, 0)
          .to(q(".pl-flash"), { autoAlpha: 0, duration: 0.5, ease: "power2.out" }, 0.07)
          .to(stage, { autoAlpha: 0, scale: 1.04, duration: 0.3, ease: "power2.in" }, 0)
          .to(blades, { autoAlpha: 1, duration: 0.15 }, 0.05)
          .to(iris, { r: maxR, rot: Math.PI / 3, duration: 1.4, ease: "power3.inOut", onUpdate: applyIris }, 0.08)
          .to(blades, { autoAlpha: 0, duration: 0.3 }, 1.2)
          .eventCallback("onComplete", done);
      };
      run();
    }, root);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, []);

  if (gone) return null;

  const lensStyle = {
    left: `${LENS_CX * 100}%`,
    top: `${LENS_CY * 100}%`,
    width: `${LENS_D * 100}%`,
  };

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="pl-veil">
        <div className="pl-grid" />
        <div className="pl-frame">
          <i className="pl-corner" /><i className="pl-corner" /><i className="pl-corner" /><i className="pl-corner" />
        </div>
        <div className="pl-hud">
          <span className="pl-rec"><b />REC</span>
          <span className="pl-exp">ISO 400 <em>f/1.8</em> 1/125</span>
          <span className="pl-city">DXB / UAE</span>
          <span className="pl-count"><b className="pl-num">001</b><i>%</i></span>
        </div>
        <div className="pl-stage" style={{ aspectRatio: `${LOGO_W} / ${LOGO_H}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pl-logo" src="/brand/echo-booths-full.png" alt="" width={LOGO_W} height={LOGO_H} />
          <div className="pl-lens" style={lensStyle}>
            <div className="pl-af"><i /><i /><i /><i /></div>
            <div className="pl-glass">
              <div className="pl-iris">
                <svg viewBox="0 0 100 100" fill="none">
                  {irisBlades.map((d, i) => <path key={i} d={d} />)}
                </svg>
              </div>
              <div className="pl-pupil" />
              <i className="pl-glint" />
            </div>
          </div>
        </div>
      </div>
      <svg className="pl-blades" preserveAspectRatio="none">
        {Array.from({ length: BLADES }, (_, i) => <line key={i} />)}
        <polygon />
      </svg>
      <div className="pl-flash" />
    </div>
  );
}
