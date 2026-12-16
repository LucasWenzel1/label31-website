import { useState } from "react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_DATA } from "@/data/site";
import { SITE_CONFIG } from "@/lib/config";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(CONTACT_DATA.topics[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[${topic}] Anfrage von ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nE-Mail: ${email.trim()}\nBetreff: ${topic}\n\n${message.trim()}`
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFallbackMailto(null);

    // Spamschutz (Honeypot)
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Bitte fülle alle Pflichtfelder (*) aus.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            _replyto: email.trim(),
            _subject: `[LABEL.31 · ${topic}] Anfrage von ${name.trim()}`,
            topic,
            message: message.trim(),
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("FormSubmit request failed");
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError(
        "Der direkte Versand hat gerade nicht geklappt. Du kannst deine Nachricht aber direkt per Mail-App schicken:"
      );
      setFallbackMailto(buildMailtoHref());
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="kontakt"
      aria-label="Kontakt"
      className="scroll-mt-20 px-gutter pb-section pt-section-tight md:scroll-mt-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[clamp(40px,6vw,100px)]">
        <div className="min-w-0">
          <SectionHeader
            eyebrow={CONTACT_DATA.eyebrow}
            titleLines={CONTACT_DATA.titleLines}
            className="mb-6 md:mb-7"
          />

          <p className="mb-8 max-w-[44ch] text-fog">{CONTACT_DATA.lead}</p>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-chrome-sheen flex flex-col items-start gap-2.5 p-[clamp(22px,3vw,36px)] font-display text-[clamp(44px,6vw,84px)] font-extrabold uppercase leading-[0.9] text-ink transition-transform duration-300 hover:brightness-105"
          >
            <small className="order-first font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
              {SITE_CONFIG.instagramHandle} ↗
            </small>
            <span>Instagram</span>
            <span className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              {CONTACT_DATA.instagramSubtitle}
            </span>
          </a>
        </div>

        <div className="relative min-w-0 border border-line bg-ink-elevated p-[clamp(22px,3.4vw,48px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-bone/45 [mask:conic-gradient(at_18px_18px,transparent_75%,#000_0)_0_0/calc(100%-18px)_calc(100%-18px)]"
          />

          <div className="relative z-10">
            <div className="mb-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-fog">
                {CONTACT_DATA.formKicker}
              </div>
              <div className="mt-1 font-display text-3xl font-extrabold uppercase leading-none text-bone">
                {CONTACT_DATA.formTitle}
              </div>
            </div>

            {submitted ? (
              <div
                role="status"
                className="space-y-4 border border-line bg-ink p-6 font-mono text-[13px] tracking-[0.04em] text-bone"
              >
                <p className="m-0 leading-relaxed">{CONTACT_DATA.successMessage}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setError(null);
                      setFallbackMailto(null);
                    }}
                  >
                    Neue Nachricht schreiben
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                {/* Unsichtbares Honeypot-Feld gegen Bots */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="contact-name">Name *</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Dein Name"
                      maxLength={256}
                      required
                      disabled={isSubmitting}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="contact-email">E-Mail *</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="du@beispiel.de"
                      maxLength={256}
                      required
                      disabled={isSubmitting}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="contact-topic">Betreff</Label>
                  <select
                    id="contact-topic"
                    name="topic"
                    disabled={isSubmitting}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="min-h-[44px] w-full appearance-none rounded-none border-0 border-b border-line bg-transparent bg-[linear-gradient(45deg,transparent_50%,var(--color-bone)_50%),linear-gradient(135deg,var(--color-bone)_50%,transparent_50%)] bg-[position:calc(100%-12px)_50%,calc(100%-6px)_50%] bg-[length:6px_6px] bg-no-repeat px-0 py-2.5 pr-7 text-base text-bone transition-colors focus:border-stamp focus:outline-none"
                  >
                    {CONTACT_DATA.topics.map((item) => (
                      <option
                        key={item}
                        value={item}
                        className="bg-ink-elevated text-bone"
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="contact-message">Nachricht *</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Für Booking-Anfragen bitte Artist und Wunschtermin angeben."
                    maxLength={5000}
                    required
                    disabled={isSubmitting}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <div role="alert" className="space-y-3">
                    <p className="m-0 font-mono text-xs text-rec">{error}</p>
                    {fallbackMailto && (
                      <Button asChild variant="outline" className="w-full">
                        <a href={fallbackMailto}>
                          In Mail-App öffnen <span aria-hidden="true">→</span>
                        </a>
                      </Button>
                    )}
                  </div>
                )}

                <Button
                  type="submit"
                  variant="chrome"
                  disabled={isSubmitting}
                  className="w-full py-4"
                >
                  {isSubmitting ? "Wird gesendet …" : "Absenden"}{" "}
                  <span aria-hidden="true">→</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
