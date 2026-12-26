import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Coding } from "@/components/sections/coding";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { portfolio, socialLinks } from "@/data/portfolio";
import { homeTitle, pageMetadata } from "@/lib/metadata";
import { absoluteSiteUrl, resumeHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: homeTitle,
  description: portfolio.description,
  path: "/",
});

export default function HomePage() {
  const homeUrl = absoluteSiteUrl("/");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: homeTitle,
    description: portfolio.description,
    ...(homeUrl && { url: homeUrl, "@id": `${homeUrl}#profile` }),
    mainEntity: {
      "@type": "Person",
      ...(homeUrl && { url: homeUrl, "@id": `${homeUrl}#person` }),
      name: portfolio.name,
      jobTitle: portfolio.title,
      description: portfolio.description,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: portfolio.institution,
        alternateName: portfolio.institutionShort,
      },
      knowsAbout: portfolio.primarySkills,
      sameAs: Object.values(socialLinks),
    },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Hero resumeHref={resumeHref} />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <Coding />
      <Contact />
    </>
  );
}
