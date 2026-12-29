const appConfig = {
  displayName: "Atul Chaurasia",
  shortName: "Atul",
  initials: "AC",
  role: "AI/ML Engineer",
  avatar: "https://avatars.githubusercontent.com/atullchaurasia?s=460",
  location: "India",
  bio: "AI/ML engineer building LLM agents, RAG systems and MCP tools.",
  description:
    "AI/ML engineer in Indore, India. I build LLM agents, RAG systems and MCP tools for production. Open to AI engineering roles in the UAE.",
  // site related
  siteName: "Atul Chaurasia Portfolio",
  siteUrl: "atxl.in",
  url: "https://www.atxl.in",
  emails: ["atul.chaurasia38@gmail.com"],
  creator: "Atul Chaurasia",

  // Each key needs an entry in src/components/icons/tech.ts and icons.json.
  skills: {
    ai: ["langgraph", "langchain", "mcp", "googleadk", "langsmith", "temporal", "gemini", "huggingface"],
    data: ["postgres", "pgvector", "pinecone", "mongodb", "neo4j"],
    ml: ["pytorch", "tensorflow", "sklearn", "xgboost", "spacy", "numpy", "pandas"],
    backend: ["python", "sql", "fastapi"],
    cloud: ["aws", "gcp", "docker", "git", "github", "cicd"],
  },
  // Skills without a logo, shown as text chips under the group with the same key.
  topics: {
    ai: ["LLMs", "RAG", "Prompt Engineering", "Agent Orchestration", "HITL Workflows"],
    data: [],
    ml: [
      "NLP",
      "Deep Learning",
      "Fine-Tuning",
      "Ensemble Learning",
      "Model Evaluation",
      "Hyperparameter Tuning",
      "Transformers",
      "BERT",
      "ViT",
      "CNN",
      "LSTM",
      "GAN",
      "VAE",
      "LoRA",
      "QLoRA",
    ],
    backend: ["REST API Development", "Microservices Architecture", "System Design"],
    cloud: ["Model Deployment", "MLOps", "Data Pipelines"],
  } as Record<"ai" | "data" | "ml" | "backend" | "cloud", string[]>,

  keywords: [
    "Atul Chaurasia",
    "AI engineer",
    "machine learning engineer",
    "LLM agents",
    "RAG",
    "Model Context Protocol",
    "LangGraph",
    "Python",
    "Indore",
    "India",
  ],
  seo: {
    locale: "en_US",
  },
  social: {
    github: "https://github.com/atullchaurasia",
    linkedin: "https://www.linkedin.com/in/atul-chaurasia-77b5081b9/",
    twitter: "https://x.com/atullchaurasia",
  },
  usernames: {
    github: "atullchaurasia",
    twitter: "atullchaurasia",
    linkedin: "atul-chaurasia-77b5081b9",
  },
  // Add your own ids here to turn on Google Analytics or AdSense. Empty means neither script loads.
  verifications: {
    "google.analytics": "",
    "google.adsense": "",
  },
};

// immutable export
Object.freeze(appConfig);

export { appConfig };
export const resume_link = "/Atul-Chaurasia-CV.pdf";
