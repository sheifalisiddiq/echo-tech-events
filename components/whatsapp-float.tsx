"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

/**
 * Floating WhatsApp button, shown once the element with id `watch` (the page's main WhatsApp button) is off screen.
 * Portaled to <body>: the page-enter wrapper is a stacking context, so inside it the footer would cover the button.
 */
export function WhatsAppFloat({ href, label, watch }: { href: string; label: string; watch: string }) {
  const [body, setBody] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setBody(document.body);
    const target = document.getElementById(watch);
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setOn(!entry.isIntersecting));
    io.observe(target);
    return () => io.disconnect();
    // href changes per booth page, whose WhatsApp button is a new element to observe.
  }, [watch, href]);

  if (!body) return null;
  return createPortal(
    <a href={href} target="_blank" rel="noopener noreferrer" className={on ? "wa-float is-on" : "wa-float"} aria-label={label}>
      <WhatsAppIcon />
    </a>,
    body,
  );
}
