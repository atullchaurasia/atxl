import { createServerFn } from "@tanstack/react-start";
import { appConfig } from "root/project.config";
import { type ActivityItem, getContributionDays, getGithubProfile } from "~/api/github";
import { edgeMemo } from "~/lib/cache";
import { cacheResponse } from "./http-cache";

const DAY = 86_400_000;

export type HomeData = {
  calendar: { date: string; count: number }[];
  github: { followers: number; stars: number; repos: number; contributions: number } | null;
  activity: ActivityItem[];
};

/** Everything the home page needs, shaped on the server so the client renders it as is. */
export const getHomeData = createServerFn({ method: "GET" }).handler(() => {
  cacheResponse(300);
  return cachedHomeData();
});

const cachedHomeData = edgeMemo("home", buildHomeData, 900, (d) => d.github !== null && d.calendar.length > 0);

const logged = (source: string) => (err: unknown) => {
  console.error(`[home] ${source}`, err);
  return null;
};

async function buildHomeData(): Promise<HomeData> {
  const username = appConfig.usernames.github;
  const [profile, days] = await Promise.all([
    getGithubProfile(username).catch(logged("github")),
    getContributionDays(username).catch(logged("contributions")),
  ]);

  const today = new Date().toISOString().slice(0, 10);
  const cutoff = new Date(Date.now() - 364 * DAY).toISOString().slice(0, 10);
  const calendar = (days ?? [])
    .filter((d) => d.date >= cutoff && d.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({ date: d.date, count: d.count }));

  return {
    calendar,
    github: profile
      ? {
          followers: profile.followers,
          stars: profile.stars,
          repos: profile.repos,
          contributions: calendar.reduce((sum, d) => sum + d.count, 0),
        }
      : null,
    activity: profile?.activity ?? [],
  };
}
