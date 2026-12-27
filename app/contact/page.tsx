import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Request a Quote", description: "Tell ECHO BOOTHS about your upcoming event in Dubai or the UAE." };

export default function ContactPage() {
  return (
    <main className="cq-page">
      <section className="cq">
        <div className="cq-intro">
          <h1>Tell us about <em>your event.</em></h1>
          <p>Share a few details and we will get back to you with a quote.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-button">
            <span className="wa-badge"><WhatsAppIcon /></span>
            <span className="wa-label"><strong>Prefer to chat?</strong><small>Message us on WhatsApp</small></span>
          </a>
          <ul className="cq-contacts">
            <li><a href="tel:+971503482477"><Phone aria-hidden="true" /><span><small>Call us</small>+971 50 348 2477</span></a></li>
            <li><a href="mailto:info@echobooths.ae"><Mail aria-hidden="true" /><span><small>Email us</small>info@echobooths.ae</span></a></li>
          </ul>
        </div>
        <QuoteForm />
      </section>
    </main>
  );
}
