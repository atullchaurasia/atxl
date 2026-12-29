import { createFileRoute } from "@tanstack/react-router";
import JourneyPageClient from "~/features/journey/client";
import { seo } from "~/utils/seo";

export const Route = createFileRoute("/_pages/journey")({
  head: () =>
    seo({
      title: "Journey",
      description: "How Atul Chaurasia got here: Supersourcing, ICAR, Me.AI and BestPeers Infotech.",
      path: "/journey",
      keywords: ["developer journey", "software engineer", "AI engineer", "career", "Atul Chaurasia"],
    }),
  component: JourneyPageClient,
});
