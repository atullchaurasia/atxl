import { appConfig } from "root/project.config";
import { ArrowLink } from "@/components/site/link";
import { Page, PageHeader, Section } from "@/components/site/page";
import { TechList, TechTile, TopicList } from "@/components/site/tech-chip";

const GROUPS = Object.entries(appConfig.skills) as [keyof typeof appConfig.skills, readonly string[]][];

export default function TechStackPage() {
  return (
    <Page className="flex flex-col gap-16 lg:gap-12">
      <PageHeader title="tech stack." description="The languages, frameworks and methods I work with." className="mb-0">
        <ArrowLink href="/projects" className="w-fit text-sm">
          See them in projects
        </ArrowLink>
      </PageHeader>

      {GROUPS.map(([group, tools], i) => (
        <Section
          key={group}
          id={group}
          title={`${group}.`}
          meta={tools.length + appConfig.topics[group].length}
          index={i + 1}
        >
          <TechList>
            {tools.map((tool) => (
              <li key={tool}>
                <TechTile name={tool} />
              </li>
            ))}
          </TechList>
          <TopicList topics={appConfig.topics[group]} className="mt-4" />
        </Section>
      ))}
    </Page>
  );
}
