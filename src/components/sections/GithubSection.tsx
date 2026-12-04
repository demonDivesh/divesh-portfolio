import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import { fallbackRepos, hiddenRepos, type RepoCard } from "@/data/github";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
}

/** Real public repos from the GitHub API (revalidated hourly); falls back to static data on any failure. */
async function getRepos(): Promise<RepoCard[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${personal.githubUser}/repos?per_page=30&sort=pushed`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          // Optional: a token only raises the API rate limit; no scopes needed.
          ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return fallbackRepos;
    const data = (await res.json()) as ApiRepo[];
    const repos = data
      .filter(
        (r) =>
          !r.fork &&
          !r.archived &&
          r.name.toLowerCase() !== personal.githubUser.toLowerCase() && // profile README repo
          !hiddenRepos.some((h) => h.toLowerCase() === r.name.toLowerCase()),
      )
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description ?? "",
        language: r.language ?? "",
        url: r.html_url,
      }));
    return repos.length > 0 ? repos : fallbackRepos;
  } catch {
    return fallbackRepos;
  }
}

export async function GithubSection() {
  const repos = await getRepos();

  return (
    <section id="github" aria-labelledby="github-heading" className="border-t border-line bg-bg-2/40 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading id="github-heading">Code, experiments, and continuous improvement.</SectionHeading>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="rounded-xl border border-line bg-card p-7">
              <GithubIcon className="size-10 text-fg" />
              <p className="mt-6 font-display text-2xl font-semibold">{personal.githubUser}</p>
              <p className="mt-1 font-mono text-sm text-fg-3">github.com/{personal.githubUser}</p>
              <p className="mt-5 text-[15px] text-fg-2">Public repositories, experiments and project source.</p>
              <Button href={personal.github} external variant="secondary" className="mt-7">
                View profile
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
              {repos.map((repo) => {
                const body = (
                  <>
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-medium text-fg [overflow-wrap:anywhere]">{repo.name}</span>
                      {repo.description ? (
                        <span className="mt-1 block text-sm text-fg-2">{repo.description}</span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-fg-3 sm:pt-1.5">
                      {repo.language}
                      {repo.url ? (
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      ) : null}
                    </span>
                  </>
                );
                return (
                  <li key={repo.name}>
                    {repo.url ? (
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col gap-2 px-5 py-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:px-6"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:px-6">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
