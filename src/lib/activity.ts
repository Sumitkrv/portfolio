export type GitHubActivityEvent = {
  id: string;
  action: string;
  repository: string;
  date: string;
};

export type CodingActivitySnapshot = {
  repositories: number | null;
  events: GitHubActivityEvent[] | null;
};

export function isGitHubRepository(value: unknown): value is string {
  return typeof value === "string" && /^[\w-]+\/[\w.-]+$/.test(value);
}

export function isActivitySnapshot(
  value: unknown,
): value is CodingActivitySnapshot {
  if (
    !value ||
    typeof value !== "object" ||
    !("repositories" in value) ||
    !("events" in value)
  ) {
    return false;
  }

  const { repositories, events } = value;
  return (
    (repositories === null ||
      (typeof repositories === "number" &&
        Number.isSafeInteger(repositories) &&
        repositories >= 0)) &&
    (events === null ||
      (Array.isArray(events) &&
        events.every(
          (event) =>
            event &&
            typeof event.id === "string" &&
            typeof event.action === "string" &&
            isGitHubRepository(event.repository) &&
            typeof event.date === "string" &&
            Number.isFinite(Date.parse(event.date)),
        )))
  );
}
export const recentActivityLimit = 3;
