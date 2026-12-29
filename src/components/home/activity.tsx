import { resume_link } from "root/project.config";
import { GithubCalendar } from "@/components/blocks/github-calendar";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/site/link";
import { EMAIL } from "@/components/site/nav";
import { Well } from "@/components/site/page";
import { StatsEmpty } from "@/components/stats/stats-empty";
import { RollText } from "@/components/text/roll-text";
import { cn } from "@/lib/cn";

// The ramp is the accent at rising strength, so the graph follows the picked theme.
const ACCENT_RAMP =
  "[--chart-scale-2:color-mix(in_oklab,var(--primary)_22%,transparent)] [--chart-scale-3:color-mix(in_oklab,var(--primary)_42%,transparent)] [--chart-scale-4:color-mix(in_oklab,var(--primary)_68%,transparent)] [--chart-scale-5:var(--primary)]";

// The year can be wider than the pane: it still scrolls, without a bar, and the clipped edge fades.
const EDGE_FADE =
  "max-xl:[&>div:has(>[role=toolbar])]:[mask-image:linear-gradient(to_right,transparent,black_28px)] [&>div:has(>[role=toolbar])]:[scrollbar-width:none] [&>div:has(>[role=toolbar])::-webkit-scrollbar]:hidden";

export function Activity({ days }: { days: { date: string; count: number }[] }) {
  return (
    <Well
      className="rise [--i:2]"
      footer={
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">AI/ML engineer, open to AI engineering roles in the UAE.</p>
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
      }
    >
      {days.length ? (
        <GithubCalendar
          days={days}
          size="fluid"
          shape="rounded"
          showTotal
          showLegend
          locale="en-US"
          labels={{ grid: "GitHub contributions, last 12 months" }}
          className={cn(ACCENT_RAMP, EDGE_FADE)}
        />
      ) : (
        <StatsEmpty
          ghost="calendar"
          icon="brand-github"
          retry
          title="Contribution graph is resting"
          description="GitHub didn't answer this time. It comes back on the next refresh."
          className="min-h-52 border-0"
        />
      )}
    </Well>
  );
}
