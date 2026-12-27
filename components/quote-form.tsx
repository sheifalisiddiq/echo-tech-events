"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { experiences } from "@/lib/data";

const eventTypes = ["Corporate event", "Brand activation", "Exhibition / conference", "Hospitality", "Wedding / private", "Other"];

type Errors = Partial<Record<"name" | "phone" | "email" | "eventType", string>>;

function validate(data: FormData): Errors {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (!get("name")) errors.name = "Please tell us your name.";
  if (get("phone").replace(/\D/g, "").length < 6) errors.phone = "Please enter a valid phone number.";
  if (!/^\S+@\S+\.\S+$/.test(get("email"))) errors.email = "Please enter a valid email address.";
  if (!get("eventType")) errors.eventType = "Please choose one.";
  return errors;
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="cq-field">
      <label htmlFor={`cq-${id}`}>{label}{optional && <small>Optional</small>}</label>
      {children}
      {error && <p className="cq-error" id={`cq-${id}-error`}>{error}</p>}
    </div>
  );
}

/** Dropdown of checkboxes, so guests can pick several experiences. */
function InterestPicker() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function toggle(slug: string) {
    setPicked((cur) => (cur.includes(slug) ? cur.filter((x) => x !== slug) : [...cur, slug]));
  }

  const summary = experiences.filter((x) => picked.includes(x.slug)).map((x) => x.shortTitle).join(", ");

  return (
    <div
      className="cq-field"
      ref={root}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { setOpen(false); trigger.current?.focus(); } }}
    >
      <label htmlFor="cq-interests" id="cq-interests-label">What are you interested in?<small>Optional, pick as many as you like</small></label>
      <div className="cq-select">
        <button type="button" id="cq-interests" ref={trigger} aria-labelledby="cq-interests-label cq-interests-value" aria-expanded={open} aria-controls="cq-interests-list" onClick={() => setOpen(!open)}>
          <span id="cq-interests-value" className={summary ? undefined : "is-empty"}>{summary || "Select experiences"}</span>
        </button>
        <ChevronDown aria-hidden="true" />
        <div className="cq-menu" id="cq-interests-list" role="group" aria-labelledby="cq-interests-label" hidden={!open} data-lenis-prevent>
          {experiences.map((x) => (
            <label key={x.slug}>
              <input type="checkbox" name="experiences" value={x.title} checked={picked.includes(x.slug)} onChange={() => toggle(x.slug)} />
              {x.shortTitle}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [firstName, setFirstName] = useState("");
  const thanks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "done") return;
    thanks.current?.focus({ preventScroll: true });
    thanks.current?.scrollIntoView({ block: "center" });
  }, [status]);

  function clearError(e: FormEvent<HTMLFormElement>) {
    const key = (e.target as HTMLInputElement).name as keyof Errors;
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setFailure("");
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), experiences: data.getAll("experiences") }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Something went wrong.");
      setFirstName(String(data.get("name")).trim().split(" ")[0]);
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setFailure(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const invalid = (key: keyof Errors) => ({ "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `cq-${key}-error` : undefined });

  if (status === "done") {
    return (
      <div className="cq-card cq-thanks" ref={thanks} tabIndex={-1} role="status">
        <span className="cq-tick"><Check /></span>
        <h2>Thank you, {firstName}!</h2>
        <p>We have your details and will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form className="cq-card" method="post" onSubmit={onSubmit} onChange={clearError} noValidate>
      <div className="cq-grid">
        <Field id="name" label="Full name" error={errors.name}>
          <input id="cq-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required {...invalid("name")} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={errors.phone}>
          <input id="cq-phone" name="phone" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" required {...invalid("phone")} />
        </Field>
      </div>
      <Field id="email" label="Email" error={errors.email}>
        <input id="cq-email" name="email" type="email" autoComplete="email" placeholder="name@company.com" required {...invalid("email")} />
      </Field>

      <Field id="eventType" label="Event type" error={errors.eventType}>
        <div className="cq-select">
          <select id="cq-eventType" name="eventType" defaultValue="" required {...invalid("eventType")}>
            <option value="" disabled>Select event type</option>
            {eventTypes.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
      </Field>

      <InterestPicker />

      <div className="cq-grid">
        <Field id="date" label="Event date" optional>
          <input id="cq-date" name="date" type="date" />
        </Field>
        <Field id="location" label="Location" optional>
          <input id="cq-location" name="location" type="text" autoComplete="off" placeholder="e.g. Dubai Marina" />
        </Field>
      </div>
      <Field id="notes" label="Anything else we should know?" optional>
        <textarea id="cq-notes" name="notes" rows={4} placeholder="Guest count, branding ideas, timings..." />
      </Field>

      <p className="cq-error" role="alert">{failure}</p>
      <button type="submit" className="button button-light cq-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send enquiry"} <ArrowRight />
      </button>
    </form>
  );
}
