# Rohit Dolare — Portfolio

Professional single-page portfolio for **Rohit Dolare**, Full-Stack Product Engineer.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion

## Content

All hire-me content lives in `src/content/`:

| File | Purpose |
|------|---------|
| `profile.ts` | Identity, skills, links |
| `experience.ts` | Work history |
| `projects.ts` | **Add projects here** — UI maps the array |
| `awards.ts` | Awards & certifications |
| `photos.ts` | Photography gallery |
| `site.ts` | Metadata & nav |

### Adding a project

Append an object to `projects` in `src/content/projects.ts`:

```ts
{
  id: "my-new-app",
  title: "My New App",
  summary: "Short description.",
  stack: ["React Native", "TypeScript"],
  status: "shipped",
  href: "https://github.com/rohitdolare/my-new-app",
  featured: true,
  year: "2026",
  highlights: ["Optional bullet"],
}
```

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
