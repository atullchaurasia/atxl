import { createFileRoute } from "@tanstack/react-router";
import ProjectsShowcase from "~/features/projects/client";
import { seo } from "~/utils/seo";
import { breadcrumbs } from "~/utils/structured-data";

export const Route = createFileRoute("/_pages/projects/")({
  head: () =>
    seo({
      title: "Projects",
      description:
        "Things I've built: MCP Firewall, a multi-agent airline assistant, a traffic-forecasting GNN and more, each with the problem, what worked and the stack.",
      path: "/projects",
      jsonLd: [breadcrumbs(["Projects", "/projects"])],
      keywords: ["Atul Chaurasia projects", "AI agents", "MCP", "RAG", "deep learning", "open source"],
    }),
  component: ProjectsShowcase,
});
