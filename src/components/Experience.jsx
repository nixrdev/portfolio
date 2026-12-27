import { EXPERIENCES } from "../constants/index.js";

export default function Experience() {
  return (
    <section className="w-full" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="pb-6 font-hand text-2xl font-normal leading-none sm:text-3xl">
        Experience
      </h2>

      <ol className="divide-y divide-line/25">
        {EXPERIENCES.map((exp) => (
          <li key={exp.company} className="py-6 first:pt-0 last:pb-0">
            <h3 className="text-lg font-bold leading-tight">
              {exp.role} <span className="font-medium text-paper/75">· {exp.company}</span>
            </h3>
            <p className="mt-1 text-sm text-paper/70">{exp.year} · {exp.location}</p>
            {exp.progression && <p className="mt-1 text-sm text-paper/75">{exp.progression}</p>}

            <div className="mt-3 max-w-[68ch] space-y-3 leading-relaxed">
              <p>
                {exp.project && (
                  <>
                    <a href={exp.project.href} className="font-semibold underline underline-offset-4">{exp.project.name}</a>{" "}
                  </>
                )}
                {exp.description}
              </p>
              {exp.highlights && (
                <ul className="list-disc space-y-1 pl-5 text-sm text-paper/85">
                  {exp.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
              {exp.earlierWork && (
                <details className="text-sm">
                  <summary className="w-fit cursor-pointer font-semibold underline underline-offset-4">
                    Earlier work at {exp.company}
                  </summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-paper/85">
                    {exp.earlierWork.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
