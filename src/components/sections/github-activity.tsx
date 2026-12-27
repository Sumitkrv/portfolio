"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  isActivitySnapshot,
  recentActivityLimit,
  type CodingActivitySnapshot,
} from "@/lib/activity";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const unavailable: CodingActivitySnapshot = {
  repositories: null,
  events: null,
};

export function GitHubActivity({ profile }: { profile: string }) {
  const card = useRef<HTMLElement>(null);
  const [activity, setActivity] = useState<CodingActivitySnapshot>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const element = card.current;
    if (!element) return;

    const controller = new AbortController();
    let timeout: number;
    let active = true;

    async function load() {
      setLoading(true);
      timeout = window.setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetch("/api/coding-activity", {
          signal: controller.signal,
        });
        const data: unknown = response.ok ? await response.json() : null;
        if (active) setActivity(isActivitySnapshot(data) ? data : unavailable);
      } catch {
        if (active) setActivity(unavailable);
      } finally {
        window.clearTimeout(timeout);
        if (active) setLoading(false);
      }
    }

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) return;
              observer?.disconnect();
              void load();
            },
            { rootMargin: "160px" },
          )
        : undefined;

    if (observer) observer.observe(element);
    else void load();

    return () => {
      active = false;
      observer?.disconnect();
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const repositories = activity?.repositories;
  const events = activity?.events?.slice(0, recentActivityLimit);
  const eventCount = events?.length ?? 0;

  return (
    <article
      ref={card}
      aria-labelledby="github-activity-heading"
      className="min-w-0 rounded-panel border border-line bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-5">
        <h3
          id="github-activity-heading"
          className="inline-flex items-center gap-2 text-base font-extrabold"
        >
          <GitBranch aria-hidden="true" className="size-4 text-accent-strong" />
          GitHub activity
        </h3>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-accent-strong underline-offset-4 hover:underline"
        >
          GitHub profile{" "}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
      <div className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-y border-line bg-muted/50 px-4 sm:px-5">
        <a
          href={`${profile}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline-offset-4 hover:text-accent-strong hover:underline"
        >
          Public repositories{" "}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
        {repositories != null && (
          <p className="text-base font-extrabold text-accent-strong tabular-nums">
            <span className="sr-only">Repository count </span>
            {repositories}
          </p>
        )}
      </div>
      <div className="px-4 pt-3 pb-2 sm:px-5">
        <h4 className="mb-2 text-sm font-extrabold">Recent public events</h4>
        <div className="min-h-36">
          <p
            role="status"
            className={eventCount ? "sr-only" : "text-sm text-muted-foreground"}
          >
            {eventCount
              ? `Loaded ${eventCount} recent GitHub events.`
              : events
                ? "No recent coding events in the public feed."
                : activity
                  ? "The recent activity feed is currently unavailable."
                  : loading
                    ? "Loading GitHub activity…"
                    : "Browse recent activity on my GitHub profile."}
          </p>
          {eventCount > 0 && (
            <ul role="list">
              {events?.map(({ id, action, repository, date }) => (
                <li
                  key={id}
                  className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-line text-xs last:border-b-0"
                >
                  <a
                    href={`https://github.com/${repository}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={repository}
                    className="flex min-h-11 min-w-0 flex-col justify-center leading-tight underline-offset-3 hover:text-accent-strong hover:underline"
                  >
                    <span className="truncate text-muted-foreground">
                      {action}
                    </span>
                    <span className="truncate font-bold">{repository}</span>
                  </a>
                  <time
                    className="text-right whitespace-nowrap text-muted-foreground"
                    dateTime={date}
                  >
                    {dateFormatter.format(new Date(date))}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
