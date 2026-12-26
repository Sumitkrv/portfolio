import { Mail } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SocialLinks } from "@/components/layout/social-links";
import { ContactForm, CopyEmail } from "@/components/sections/contact-form";
import { SectionLabel } from "@/components/sections/section-label";
import { portfolio } from "@/data/portfolio";
import { emailHref } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="site-shell section-spacing grid items-start gap-7 md:grid-cols-[.88fr_1.12fr] lg:gap-16">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
          <h2 id="contact-heading" className="display-heading">
            Let’s talk
          </h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
            I’m open to software development opportunities and happy to talk
            about my projects or experience.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={emailHref}
              className="flex min-w-0 min-h-11 items-center gap-2.5 text-sm font-bold hover:text-accent-strong"
            >
              <Mail
                aria-hidden="true"
                className="size-4 shrink-0 text-accent-strong"
              />
              <span className="min-w-0 wrap-anywhere">{portfolio.email}</span>
            </a>
            <CopyEmail email={portfolio.email} />
          </div>
          <div className="mt-3">
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <ContactForm email={portfolio.email} />
        </Reveal>
      </div>
    </section>
  );
}
