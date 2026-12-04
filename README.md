# Divesh Sharma — Portfolio

A dark, engineering-focused portfolio for **Divesh Sharma** (Software Engineer | Backend & Full-Stack).
Frontend only: no database, no backend, no required environment variables.

## Technology stack

- Next.js 16 (App Router, Turbopack) and React 19
- TypeScript (strict)
- Tailwind CSS v4
- Motion for React (`motion`, loaded through `LazyMotion` to keep the bundle small)
- Lucide React for icons (GitHub and LinkedIn marks are inline SVG, since Lucide v1 dropped brand icons)
- Self-hosted fonts (Space Grotesk, Inter, JetBrains Mono, SIL OFL) via `next/font/local`, so there are no runtime or build-time requests to Google
- Server Components by default; client components only for the navbar, scroll reveals, the interactive hero diagram and the copy-email button

## Run it in VS Code

1. Install **Node.js 20.9 or newer** (22 LTS recommended) from https://nodejs.org and **Git** from https://git-scm.com.
2. Unzip the project and open the folder in VS Code (**File → Open Folder…**, choose `divesh-portfolio`).
3. Open the integrated terminal (**Ctrl+\`**, or **Terminal → New Terminal**).
4. Check Node: `node -v` (must print v20.9 or higher).
5. Install and start:
   ```bash
   npm install
   npm run dev
   ```
6. Open http://localhost:3000. Edits hot-reload automatically.

Recommended VS Code extensions: **ESLint**, **Tailwind CSS IntelliSense**.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build (run this before every deploy) |
| `npm run start` | Serve the production build locally (run `build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Project structure

```
src/
  app/            layout, page, metadata routes (icon, apple-icon, opengraph-image, robots, sitemap), not-found
  components/
    layout/       Navbar, Footer, Container, CurrentYear
    sections/     Hero, About, Projects, Skills, EngineeringApproach, Experience, GithubSection, Contact
    projects/     ProjectCard, ProjectVisual and the three CSS/SVG project visuals
    ui/           Button, Badge, SectionHeading, SocialLinks, Reveal, Terminal, MotionProvider, icons
  data/           personal.ts, projects.ts, skills.ts, experience.ts, github.ts  <- edit content here
  fonts/          self-hosted woff2 files
  lib/utils.ts
public/
  resume.pdf      the resume that the Download buttons serve
```

## Update personal details

Everything lives in `src/data/`:

- `personal.ts` — name, email, phone, GitHub, LinkedIn, hero tags, SEO title and description, nav links.
- `skills.ts` — skill groups. `experience.ts` — education, training and the four-step approach.
- Page copy for the About and Contact sections is in `src/components/sections/About.tsx` and `Contact.tsx`.

## Add or change project links

Open `src/data/projects.ts`. Each project has:

- `github` — repository URL. Currently set to your three public repositories. Clear it (`""`) and the button falls back to your GitHub profile.
- `liveDemo` — leave `""` and the **Live Demo** button is not rendered. Add a URL and it appears.

### GitHub section

`GithubSection` reads your public repositories from the GitHub API (revalidated hourly) and falls back to `src/data/github.ts` if the API is unreachable or rate-limited. It excludes forks, archived repos and your profile-README repo. Small practice repos (`notes--app`, `notes--app-divine`, `git-demio`) are hidden by default; edit `hiddenRepos` in `src/data/github.ts` to change that. Optionally set `GITHUB_TOKEN` (a token with no permissions) to raise the API rate limit.

## Replace the resume PDF

Overwrite `public/resume.pdf` with the new file, keeping the same name. The download buttons save it as `Divesh_Sharma_Resume.pdf`. No code change is needed.

## Deploy: Git and GitHub

Create an **empty** repository on GitHub first (github.com → New repository, no README, no .gitignore), for example `portfolio`. Then, from the project folder:

```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/demonDivesh/portfolio.git
git push -u origin main
```

Replace `portfolio` with your repository name if different. If Git asks for a password, use a GitHub personal access token or sign in through the browser prompt.

## Deploy: Vercel

1. Push the project to GitHub (above).
2. Go to https://vercel.com, sign in with GitHub, then **Add New… → Project**.
3. **Import** the repository.
4. Confirm **Framework Preset: Next.js**. Root directory `./`, build command and output directory stay at their defaults.
5. Click **Deploy**. No environment variables are required.
6. Optional, later: **Settings → Domains** to connect a custom domain, then set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` under **Settings → Environment Variables** and redeploy so the canonical URL and Open Graph links use it.

Vercel CLI alternative:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Each `git push` to `main` redeploys automatically.

## Before you go live — checklist

- Open the deployed site and confirm the canonical URL and share preview use your real domain (set `NEXT_PUBLIC_SITE_URL` if you add a custom domain).
- Review the repositories listed in the GitHub section and hide any you do not want shown (`hiddenRepos`).
- Add a `liveDemo` URL for any project you host.
- Confirm the LinkedIn URL opens your profile.
