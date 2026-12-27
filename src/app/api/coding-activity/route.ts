import { connection } from "next/server";
import { socialLinks } from "@/data/portfolio";
import {
  isGitHubRepository,
  recentActivityLimit,
  type CodingActivitySnapshot,
  type GitHubActivityEvent,
} from "@/lib/activity";

const username = new URL(socialLinks.GitHub).pathname.split("/")[1];
const gitHubUserApi = `https://api.github.com/users/${encodeURIComponent(username)}`;
const freshForSeconds = 1800;
const retryAfterSeconds = 120;
const eventActions = new Map([
  ["PushEvent", "Pushed changes"],
  ["PullRequestEvent", "Pull request activity"],
]);

let snapshot: { data: CodingActivitySnapshot; expires: number } | undefined;
let pending: Promise<CodingActivitySnapshot> | undefined;

async function fetchGitHub(url: string): Promise<unknown> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-public-activity",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: freshForSeconds },
      signal: AbortSignal.timeout(3000),
      redirect: "error",
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function repositoryCount(user: unknown) {
  if (!user || typeof user !== "object" || !("public_repos" in user)) {
    return null;
  }
  const count = user.public_repos;
  return typeof count === "number" && Number.isSafeInteger(count) && count >= 0
    ? count
    : null;
}

function publicEvents(payload: unknown): GitHubActivityEvent[] | null {
  if (!Array.isArray(payload)) return null;

  const events: GitHubActivityEvent[] = [];
  for (const raw of payload) {
    if (!raw || typeof raw !== "object") continue;
    const { id, type, repo, created_at: date, public: isPublic } = raw;
    const action = eventActions.get(type);
    const repository = repo?.name;
    if (
      !action ||
      isPublic !== true ||
      typeof id !== "string" ||
      !isGitHubRepository(repository) ||
      typeof date !== "string" ||
      !Number.isFinite(Date.parse(date))
    ) {
      continue;
    }
    events.push({ id, action, repository, date });
  }
  return events
    .sort((left, right) => Date.parse(right.date) - Date.parse(left.date))
    .slice(0, recentActivityLimit);
}

async function loadActivity() {
  const [user, events] = await Promise.all([
    fetchGitHub(gitHubUserApi),
    fetchGitHub(`${gitHubUserApi}/events/public?per_page=20`),
  ]);
  const data = {
    repositories: repositoryCount(user),
    events: publicEvents(events),
  };
  const complete = data.repositories !== null && data.events !== null;
  snapshot = {
    data,
    expires:
      Date.now() + (complete ? freshForSeconds : retryAfterSeconds) * 1000,
  };
  return data;
}

export async function GET() {
  await connection();

  if (!snapshot || snapshot.expires <= Date.now()) {
    pending ??= loadActivity().finally(() => {
      pending = undefined;
    });
    await pending;
  }

  const data = snapshot?.data ?? { repositories: null, events: null };
  const complete = data.repositories !== null && data.events !== null;
  return Response.json(data, {
    headers: {
      "Cache-Control": complete
        ? "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600"
        : "public, max-age=30, s-maxage=120",
    },
  });
}
