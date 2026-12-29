import "@tanstack/react-start/server-only";
import { formatDistanceToNowStrict } from "date-fns";
import { getServerEnv } from "~/server/env.server";

export type ActivityItem = { label: string; value: string; time: string; url: string; occurredAt: string };
export type ContributionDay = { date: string; count: number };
export type GithubProfile = { followers: number; stars: number; repos: number; activity: ActivityItem[] };

type Repo = { name: string; html_url: string; fork: boolean; stargazers_count: number; pushed_at: string };

const TIMEOUT_MS = 6000;

async function getJson<T>(url: string, headers: Record<string, string> = {}): Promise<T> {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${new URL(url).hostname} returned ${res.status}`);
  return (await res.json()) as T;
}

function github<T>(path: string) {
  const token = getServerEnv().GITHUB_TOKEN;
  return getJson<T>(`https://api.github.com${path}`, {
    // GitHub rejects requests without a User-Agent, and Workers fetch sends none.
    "User-Agent": "portfolio-site",
    Accept: "application/vnd.github+json",
    // Optional: public data works without a token, at a lower rate limit.
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });
}

/** Followers, stars, repo count and the latest pushes, all from public endpoints. */
export async function getGithubProfile(username: string): Promise<GithubProfile> {
  const [user, all] = await Promise.all([
    github<{ followers: number }>(`/users/${username}`),
    github<Repo[]>(`/users/${username}/repos?per_page=100&sort=pushed`),
  ]);
  const repos = all.filter((r) => !r.fork);
  return {
    followers: user.followers,
    stars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
    repos: repos.length,
    activity: repos
      // The repo named after the user is the profile README.
      .filter((r) => r.name.toLowerCase() !== username.toLowerCase())
      .slice(0, 4)
      .map((r) => ({
        label: "Pushed to",
        value: r.name,
        time: formatDistanceToNowStrict(new Date(r.pushed_at), { addSuffix: true }),
        url: r.html_url,
        occurredAt: r.pushed_at,
      })),
  };
}

/** Daily contribution counts; GitHub has no public endpoint for them, so this reads a public mirror. */
export async function getContributionDays(username: string): Promise<ContributionDay[]> {
  const data = await getJson<{ contributions: ContributionDay[] }>(
    `https://github-contributions-api.jogruber.de/v4/${username}`,
  );
  return data.contributions;
}
