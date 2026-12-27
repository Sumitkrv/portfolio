import { PageMotion } from "@/components/animations/page-motion";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Coding } from "@/components/sections/coding";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { code360Profile, portfolio, socialLinks } from "@/data/portfolio";
import { homeTitle, pageMetadata } from "@/lib/metadata";
import { absoluteSiteUrl, resumeHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: homeTitle,
  description: portfolio.description,
  path: "/",
});

export default function HomePage() {
  const homeUrl = absoluteSiteUrl("/");
  const websiteId = absoluteSiteUrl("/#website");
  const profileId = absoluteSiteUrl("/#profile");
  const personId = absoluteSiteUrl("/#person");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...(websiteId && personId
        ? [
            {
              "@type": "WebSite",
              "@id": websiteId,
              url: homeUrl,
              name: `${portfolio.name}’s software portfolio`,
              inLanguage: "en-IN",
              publisher: { "@id": personId },
            },
          ]
        : []),
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: homeUrl,
        name: homeTitle,
        description: portfolio.description,
        inLanguage: "en-IN",
        ...(websiteId && { isPartOf: { "@id": websiteId } }),
        mainEntity: {
          "@type": "Person",
          "@id": personId,
          url: homeUrl,
          name: portfolio.name,
          description: portfolio.description,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: portfolio.institution,
            alternateName: portfolio.institutionShort,
          },
          knowsAbout: portfolio.primarySkills,
          sameAs: [...Object.values(socialLinks), code360Profile],
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <PageMotion />
      <Hero resumeHref={resumeHref} />
      <Projects />
      <Experience />
      <Skills />
      <About resumeHref={resumeHref} />
      <Coding />
      <Contact />
    </>
  );
}
