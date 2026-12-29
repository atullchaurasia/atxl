import { appConfig } from "root/project.config";
import { TextLink } from "@/components/site/link";
import { PixelHeading } from "@/components/site/page";
import { TextLoop } from "@/components/text/text-loop";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar/avatar";

const ROLES = ["AI/ML Engineer", "Agent Builder", "Data Scientist"];

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Avatar className="size-16 shadow-(--surface-shadow) ring-1 ring-border lg:hidden">
          <AvatarImage src={appConfig.avatar} alt={appConfig.displayName} fetchPriority="high" />
          <AvatarFallback>{appConfig.initials}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col gap-1">
          <PixelHeading as="h1" id="hero-name" className="text-4xl">
            {appConfig.displayName}
          </PixelHeading>
          <p className="text-base text-muted-foreground">
            {appConfig.location} <span aria-hidden>·</span> <TextLoop items={ROLES} variant="roll" intervalMs={3200} />
          </p>
        </div>
      </div>

      <div className="flex max-w-[38rem] flex-col gap-4 text-base text-muted-foreground leading-7 text-pretty">
        <p>
          I build AI agents that do real work, and the checks that show they got it right. Right now that means agents
          that turn zoning rules and map data into building designs. Before that, I shipped an AI helpdesk that handled
          over 1,000 requests a day.
        </p>
        <p>
          I also like taking models apart to see how they work, so I{" "}
          <TextLink animate={false} href="/projects/papers-in-code">
            rebuild papers in code
          </TextLink>
          . Lately I'm working on{" "}
          <TextLink animate={false} href="/projects/mcp-firewall">
            MCP Firewall
          </TextLink>{" "}
          and{" "}
          <TextLink animate={false} href="/projects/tiny-guardians">
            tiny-guardians
          </TextLink>
          .
        </p>
      </div>
    </section>
  );
}
