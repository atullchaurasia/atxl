import type { ReactNode } from "react";
import { TextLink } from "@/components/site/link";

export type JourneyEntry = { date: string; role: string; content: ReactNode };

/** Oldest first; the page shows the newest at the top. */
export const journey_data: JourneyEntry[] = [
  {
    date: "2020",
    role: "B.Tech in Computer Science",
    content: (
      <p>I studied computer science at Shri Vaishnav Vidyapeeth Vishwavidyalaya in Indore, from 2020 to 2024.</p>
    ),
  },
  {
    date: "Early 2024",
    role: "AI/ML Intern at Supersourcing",
    content: (
      <p>
        My first machine learning role. I built a resume parser, a summarization pipeline on LLaMA-2 and a salary model
        trained on more than 600,000 job listings.
      </p>
    ),
  },
  {
    date: "Mid 2024",
    role: "M.Tech in Data Science",
    content: (
      <p>
        I joined Devi Ahilya Vishwavidyalaya (DAVV) in Indore for a master's degree, from 2024 to 2026. Alongside it, I
        started <TextLink href="/projects/papers-in-code">rebuilding papers in code</TextLink>, from the Transformer to
        LLaMA 2.
      </p>
    ),
  },
  {
    date: "Aug 2025",
    role: "Research Intern at ICAR",
    content: (
      <p>
        At the National Soybean Research Institute, I trained a model on more than 50,000 crop samples to predict
        disease.
      </p>
    ),
  },
  {
    date: "Sep 2025",
    role: "AI/ML Engineer at Me.AI",
    content: (
      <p>
        I designed and deployed an AI helpdesk that handled over 1,000 requests a day, with 49 MCP tools and support for
        more than eight languages.
      </p>
    ),
  },
  {
    date: "Feb 2026",
    role: "Data Scientist at BestPeers Infotech",
    content: (
      <p>
        I build agents that turn zoning and map data into building designs, and the evaluations that check their work.
      </p>
    ),
  },
];
