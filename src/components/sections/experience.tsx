import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { TagList } from "@/components/ui/tag-list";
import { internship } from "@/data/experience";

export function Experience() {
  const { period, product, modules, contributions } = internship;

  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal>
          <h2 id="experience-heading" className="display-heading">
            Professional experience
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="mt-5 sm:mt-7">
          <article
            aria-labelledby="staqo-heading"
            className="rounded-panel border border-line border-t-2 border-t-accent-strong bg-surface"
          >
            <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-line px-4 py-4 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <h3
                  id="staqo-heading"
                  className="text-xl leading-tight font-extrabold tracking-tight sm:text-[1.65rem]"
                >
                  {internship.organization}
                </h3>
                <p className="mt-1.5 text-sm font-bold text-accent-strong sm:text-base">
                  {internship.title}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      aria-hidden="true"
                      className="size-3.5 shrink-0"
                    />
                    <span>
                      <time dateTime={period.start.dateTime}>
                        {period.start.label}
                      </time>
                      {" – "}
                      <time dateTime={period.end.dateTime}>
                        {period.end.label}
                      </time>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    {internship.location}
                  </span>
                </div>
              </div>
              <div className="rounded-control bg-zinc-950 px-2.5 py-1.5">
                <Image
                  src="/brands/staqo.png"
                  alt=""
                  width={515}
                  height={197}
                  sizes="80px"
                  className="h-auto w-20"
                />
              </div>
            </header>
            <div className="grid gap-5 p-4 sm:p-6 md:grid-cols-[1fr_1fr] md:gap-8">
              <div>
                <h4 className="font-extrabold">{product.name}</h4>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {product.description}
                </p>
                <dl className="mt-3 divide-y divide-line border-y border-line">
                  {modules.map(({ name, contribution }) => (
                    <div key={name} className="grid gap-0.5 py-2.5">
                      <dt className="text-sm font-extrabold">{name}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">
                        {contribution}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h4 className="font-extrabold">Technical contributions</h4>
                <ul
                  role="list"
                  className="feature-list mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h4 className="mt-5 mb-2 text-sm font-extrabold">
                  Technologies used
                </h4>
                <TagList items={internship.stack} />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
