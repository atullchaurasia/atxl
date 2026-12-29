import type { CSSProperties } from "react";
import { resume_link } from "root/project.config";
import { Icon, type IconType } from "@/components/icons";
import Link from "@/components/link";
import { ButtonLink } from "@/components/site/link";
import { EMAIL } from "@/components/site/nav";
import { IconChip } from "@/components/stats/icon-chip";
import { Marker } from "@/components/text/marker";
import { RollText } from "@/components/text/roll-text";

type Area = { icon: IconType; title: string; line: string; href: string; proof: string };

const AREAS: Area[] = [
  {
    icon: "sparkles",
    title: "AI agents",
    line: "Multi-step agents on LangGraph and Temporal, with a person in the loop where it matters.",
    href: "/journey",
    proof: "BestPeers, Me.AI",
  },
  {
    icon: "layers",
    title: "RAG and search",
    line: "Hybrid retrieval over documents, scans and transcripts, in more than eight languages.",
    href: "/projects/youtube-semantic-search",
    proof: "Me.AI, YouTube Semantic Search",
  },
  {
    icon: "code",
    title: "MCP tools",
    line: "Servers that let agents work with real systems, from Azure AD to zoning data.",
    href: "/projects/mcp-firewall",
    proof: "Me.AI, MCP Firewall",
  },
  {
    icon: "shield-check",
    title: "Evaluation and safety",
    line: "Grounding checks, precision and recall suites, and guards on every tool call.",
    href: "/projects/mcp-firewall",
    proof: "BestPeers, MCP Firewall",
  },
  {
    icon: "atom",
    title: "Deep learning",
    line: "Transformers, graph networks and fine-tuning, built from the paper up.",
    href: "/projects/papers-in-code",
    proof: "Papers in Code, Traffic-GNN",
  },
  {
    icon: "chart",
    title: "Applied machine learning",
    line: "Prediction models for crop disease, salaries and city traffic.",
    href: "/projects/traffic-gnn",
    proof: "ICAR, Supersourcing, Traffic-GNN",
  },
];

/** What I can be hired for: a highlighted line for a skimming founder, six areas with proof, two ways to reach me. */
export function WorkWithMe() {
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-[40rem] text-base text-muted-foreground leading-8 text-pretty">
        Building in{" "}
        <Marker variant="double-underline" tone="primary" durationMs={800}>
          <span className="text-foreground">AI agents</span>
        </Marker>
        ,{" "}
        <Marker variant="underline" tone="primary" delayMs={500}>
          <span className="text-foreground">RAG systems</span>
        </Marker>
        ,{" "}
        <Marker variant="underline" tone="primary" delayMs={750}>
          <span className="text-foreground">MCP tools</span>
        </Marker>{" "}
        or{" "}
        <Marker variant="underline" tone="primary" delayMs={1000}>
          <span className="text-foreground">deep learning</span>
        </Marker>
        ? That is the work I have shipped, and the kind I like most.
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((a, i) => (
          <li key={a.title} className="rise" style={{ "--i": i } as CSSProperties}>
            <Link
              href={a.href}
              className="group/area block h-full rounded-2xl bg-card p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex h-full flex-col gap-3 rounded-xl bg-background p-4 shadow-(--surface-shadow) transition-transform duration-(--duration-slow) ease-(--ease-out) hoverable:group-hover/area:-translate-y-px dark:bg-popover">
                <div className="flex items-center justify-between gap-2">
                  <IconChip name={a.icon} />
                  <Icon
                    name="arrow-up-right"
                    className="size-4 text-muted-foreground opacity-0 transition-opacity duration-(--duration-slow) group-hover/area:opacity-100"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-sm">{a.title}</p>
                  <p className="text-muted-foreground text-sm leading-6 text-pretty">{a.line}</p>
                </div>
                <p className="mt-auto text-muted-foreground text-xs">{a.proof}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-base text-muted-foreground">
        Not on the list? Send it anyway. I learn fast and <span className="font-medium text-foreground">own</span> the
        outcome.
      </p>

      <div className="flex flex-wrap gap-2">
        <ButtonLink href={resume_link} variant="default" size="default" className="group/roll" target="_blank">
          <Icon name="document" />
          <RollText text="View my resume" groupHover size="sm" />
        </ButtonLink>
        <ButtonLink href={`mailto:${EMAIL}`} variant="outline" size="default" className="group/roll">
          <Icon name="mail" />
          <RollText text="Send an email" groupHover size="sm" />
        </ButtonLink>
      </div>
    </div>
  );
}
