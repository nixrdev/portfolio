import { GitHubActivity } from "./ui/github-activity";
import { ExternalLink } from "lucide-react";
import { OPENSOURCE } from "../constants/index.js";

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

      <div id="opensource" className="scroll-mt-6 pt-8">
        <h3 className="pb-5 font-hand text-xl font-normal leading-none sm:text-2xl">Open Source</h3>
        <ul className="space-y-7">
          {OPENSOURCE.map((contribution) => (
            <li key={`${contribution.org}-${contribution.project}`}>
              <h4 className="text-base font-black uppercase leading-tight tracking-tight">
                {contribution.project}
                <span className="ml-2 font-semibold normal-case opacity-70">at {contribution.org}</span>
              </h4>
              <p className="mt-2 text-sm font-medium leading-relaxed opacity-80">{contribution.description}</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-wide" aria-label={`${contribution.project} contributions`}>
                {contribution.links?.map((link, index) => {
                  const pullRequest = link.match(/\/pull\/(\d+)/)?.[1];
                  return (
                    <li key={link}>
                      <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper">
                        {pullRequest ? `PR #${pullRequest}` : `Contribution ${index + 1}`}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
