import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm, CopyEmail } from "@/components/sections/contact-form";
import { Button } from "@/components/ui/button";
import { portfolio, socialLinks } from "@/data/portfolio";
import { getContactConfig } from "@/lib/contact-config";
import { emailHref } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="site-shell section-spacing grid items-start gap-7 md:grid-cols-[.87fr_1.13fr] lg:gap-14">
        <Reveal>
          <h2 id="contact-heading" className="display-heading">
            Contact
          </h2>
          <p className="mt-3 max-w-[42ch] leading-relaxed text-muted-foreground">
            For software development roles or questions about my projects, reach
            me by email or LinkedIn.
          </p>
          <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-x-2 rounded-panel border border-line bg-surface px-3 py-1.5 sm:px-4">
            <p className="min-w-0 py-1.5 text-sm font-extrabold wrap-anywhere">
              {portfolio.email}
            </p>
            <CopyEmail email={portfolio.email} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Button asChild>
              <a href={emailHref}>
                <Mail aria-hidden="true" /> Email me
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={socialLinks.LinkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <ContactForm
            email={portfolio.email}
            siteKey={getContactConfig()?.siteKey}
          />
        </Reveal>
      </div>
    </section>
  );
}
