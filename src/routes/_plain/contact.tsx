import { createFileRoute } from "@tanstack/react-router";
import { appConfig } from "root/project.config";
import ContactPageClient from "~/features/contact/client";
import { seo } from "~/utils/seo";

export const Route = createFileRoute("/_plain/contact")({
  head: () =>
    seo({
      title: "Contact",
      description: `Get in touch with ${appConfig.displayName} about a project or an idea. Email is quickest.`,
      path: "/contact",
      keywords: ["contact", "get in touch", "hire AI engineer", appConfig.displayName, "AI/ML engineer"],
    }),
  component: ContactPageClient,
});
