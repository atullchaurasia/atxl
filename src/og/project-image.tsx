import { appConfig } from "root/project.config";
import type { ProjectType } from "../lib/project.source";
import { generateOgImage } from "./generator";
import ogCss from "./og.css?inline";
import { OgTagline } from "./templates/og-tagline";
import { monogram, resolveProjectLogo } from "./utils";

type Mode = "light" | "dark";
type Card = { project: ProjectType; logo: string; mode: Mode };

/** The live site when the project links one; `href` can be a repo, which has no icon. */
const siteUrl = (project: ProjectType) => project.links?.find((l) => l.icon === "globe")?.url ?? project.href;

const DEFAULT_TEMPLATE = {
  mode: "dark" as Mode,
  render: ({ project, logo, mode }: Card) => (
    <OgTagline name={appConfig.displayName} title={project.title} logo={logo} mode={mode} />
  ),
};

/** Project card: title and logo from the project's site, else a monogram. */
export async function projectImageResponse(project: ProjectType, dark = false) {
  const template = DEFAULT_TEMPLATE;
  const mode: Mode = dark ? "dark" : template.mode;
  const logo = (await resolveProjectLogo(project.logo, siteUrl(project))) ?? monogram(project.title, mode === "dark");
  return generateOgImage(template.render({ project, logo, mode }), { css: ogCss });
}
