import { appConfig } from "root/project.config";
import type { IconType } from "@/components/icons";

export type NavLink = { label: string; href: string; description?: string; icon?: IconType };
export type NavGroup = { label: string; items: NavLink[] };
export type NavEntry = NavLink | NavGroup;

export const isGroup = (entry: NavEntry): entry is NavGroup => "items" in entry;

export const NAV: NavEntry[] = [
  { label: "home", href: "/" },
  {
    label: "work",
    items: [
      { label: "Projects", href: "/projects", description: "Things I've built and shipped", icon: "rocket" },
      { label: "Tech stack", href: "/tech-stack", description: "The tools I use most", icon: "layers" },
    ],
  },
  {
    label: "extras",
    items: [
      { label: "Journey", href: "/journey", description: "How I got here, year by year", icon: "route" },
      { label: "Links", href: "/links", description: "Everywhere else I'm online", icon: "link" },
    ],
  },
  { label: "contact", href: "/contact" },
];

export const SOCIALS: { label: string; handle: string; href: string; icon: IconType }[] = [
  { label: "GitHub", handle: `@${appConfig.usernames.github}`, href: appConfig.social.github, icon: "brand-github" },
  {
    label: "LinkedIn",
    handle: `@${appConfig.usernames.linkedin}`,
    href: appConfig.social.linkedin,
    icon: "brand-linkedin",
  },
  { label: "X", handle: `@${appConfig.usernames.twitter}`, href: appConfig.social.twitter, icon: "brand-x" },
];

export const EMAIL = appConfig.emails[0];
export const X_URL = appConfig.social.twitter;

/** True when `href` is the current route or an ancestor of it (home only matches itself). */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
