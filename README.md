# Atul Chaurasia's portfolio

The source of my portfolio site. Built with TanStack Start, Tailwind CSS and Baby UI, and made to run on Vercel or Cloudflare Workers.

## Run it

```bash
npx bun install
npx bun run dev:app
```

Then open the address it prints.

## Change the content

| To change | Edit |
| --- | --- |
| Name, bio, links, skills | `project.config.ts` |
| Jobs | `src/resume/work/` |
| Projects | `src/resume/projects/` |
| Intro text | `src/components/home/hero.tsx` |
| "Work with me" cards | `src/components/home/work-with-me.tsx` |
| Journey page | `src/data/journey.tsx` |
| Resume PDF | `public/Atul-Chaurasia-CV.pdf` |

## Publish it

**Vercel:** connect the repository. Every push builds and publishes; `vercel.json` holds the settings.

**Cloudflare Workers:**

```bash
npx wrangler login
npx bun run build
npx wrangler deploy
```

## Credit

The design and code come from [Kanak Kholwal's portfolio](https://github.com/kanakkholwal/kanakkholwal), used under the MIT license. Keep the `LICENSE` file when you share or publish this code.
