import z from "zod";
import { iconZodSchema } from "../components/icons/schema";
import { PROJECT_CATEGORIES } from "./project-categories";

/** Extra frontmatter on writing in `content/`, merged with docvia's title, description, tags and order. */
export const docSchema = z.object({
  author: z.string().optional(),
  category: z.string().default("General"),
  featured: z.boolean().optional(),
  /** First published, YYYY-MM-DD. */
  date: z.string(),
  /** Last meaningful edit, YYYY-MM-DD. */
  updated: z.string().optional(),
});

export const workSchema = z.object({
  company: z.string(),
  position: z.string(),
  badges: z.array(z.string()).optional(),
  location: z.string(),
  locationType: z.enum(["Remote", "On-site"]),
  /** Path in `public/`; initials show when unset. */
  logoUrl: z.string().optional(),
  startDate: z.string(),
  endDate: z.string().optional(),
  isCurrentEmployer: z.boolean().default(false).optional(),
  isOngoing: z.boolean().default(false).optional(),
  employmentType: z.enum(["Full-time", "Part-time", "Contract", "Internship", "Freelance", "Volunteer"]).optional(),
});

export const projectSchema = z.object({
  id: z.string(),
  href: z.url(),
  dates: z.string(),
  active: z.boolean(),
  status: z.union([z.enum(["Active", "Completed", "Archived"]), z.string()]),
  category: z.enum(PROJECT_CATEGORIES).default("Products"),
  technologies: z.array(z.string()),
  links: z.array(z.object({ label: z.string(), url: z.url(), icon: iconZodSchema.optional() })).optional(),
  image: z.url().optional(),
  logo: z.url().optional(),
  /** Path in `public/` or a full URL. */
  video: z.string().optional(),
  metrics: z.array(z.object({ label: z.string(), value: z.coerce.number().default(0) })).optional(),
});
