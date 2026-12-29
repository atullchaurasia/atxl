import { type CSSProperties, useState } from "react";
import { Icon } from "@/components/icons";
import { ProjectGrid } from "@/components/projects/project-grid";
import { ProjectList } from "@/components/projects/project-list";
import { Page, PageHeader } from "@/components/site/page";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group/toggle-group";
import { useProjects } from "@/lib/content";

type View = "list" | "grid";

export default function ProjectsShowcase() {
  const projects = useProjects();
  const [view, setView] = useState<View>("list");

  return (
    <Page>
      <PageHeader
        title="projects."
        eyebrow={`${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
        description="Products, libraries, tools and experiments I've built end to end, from the ones I run today to the first things I shipped."
      />

      <div className="rise flex flex-col gap-5" style={{ "--i": 1 } as CSSProperties}>
        <div className="flex justify-end">
          <ToggleGroup
            label="Layout"
            variant="outline"
            size="sm"
            value={view}
            onValueChange={(v) => v && setView(v as View)}
          >
            <ToggleGroupItem value="list" aria-label="List">
              <Icon name="list" />
              <span className="max-sm:sr-only">List</span>
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Grid">
              <Icon name="layout-grid" />
              <span className="max-sm:sr-only">Grid</span>
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {view === "list" ? <ProjectList projects={projects} /> : <ProjectGrid projects={projects} />}
      </div>
    </Page>
  );
}
