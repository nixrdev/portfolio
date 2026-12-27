import { GitHubActivity } from "./ui/github-activity";
import { ExternalLink } from "lucide-react";

const USERNAME = "nixrdev";

export default function GitHubContributions() {
  return (
    <section className="w-full space-y-3" aria-labelledby="contributions-heading">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="contributions-heading" className="font-hand text-2xl font-normal leading-none sm:text-3xl">
          Contributions
        </h2>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold lowercase underline decoration-1 underline-offset-4 opacity-70 hover:opacity-100"
        >
          @{USERNAME} ↗
        </a>
      </div>

      <GitHubActivity
        username={USERNAME}
        year="the past year"
        showMonths
        className="mx-auto"
      />

      <div id="opensource" className="flex scroll-mt-6 items-center gap-2 pt-4">
        <a
          href="https://jolly-almandine-45e.notion.site/Open-source-contributions-4436c94f900580559057f1cef159ebce"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-base font-bold underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          OSS contributions
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
        <span className="inline-flex min-w-0 items-center gap-1 text-[var(--hero-gradient-via)]">
          <svg aria-hidden="true" className="h-6 w-8 shrink-0 sm:h-7 sm:w-10" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M35 5C27 19 14 21 3 10M3 10l10 1M3 10l2 9" />
          </svg>
          <span className="-rotate-3 font-note text-2xl font-medium leading-none sm:text-3xl">at well-known orgs</span>
        </span>
      </div>
    </section>
  );
}
