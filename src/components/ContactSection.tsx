"use client";

import SectionReveal from "./SectionReveal";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  return (
    <section id="contact" className="contact" aria-label="Contact information">
      <SectionReveal>
        <div className="contact__content">
          <header className="section__header">
            <span className="section__eyebrow">Connect</span>
            <h2 className="section__title section__title--gradient">
              Get in Touch
            </h2>
            <p className="section__subtitle">
              Join our community on Discord or follow us on X
            </p>
          </header>

          <div className="contact-buttons">
            <MagneticButton
              className="btn btn--primary btn--lg"
              href="https://discord.gg/UnhZDUH93X"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Discord
            </MagneticButton>
            <MagneticButton
              className="btn btn--secondary btn--lg"
              href="https://x.com/GoLazyStudios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow GoLazy on X (Twitter)"
            >
              Follow on X
            </MagneticButton>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
