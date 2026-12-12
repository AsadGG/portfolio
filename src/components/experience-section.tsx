import { MapPinIcon } from "lucide-react";
import { useState } from "react";

import { ProjectCard } from "#/components/project-card";
import { SectionHeading } from "#/components/section-heading";
import { SectionReveal } from "#/components/section-reveal";
import { SectionState } from "#/components/section-state";
import { Button } from "#/components/ui/button";
import { Skeleton } from "#/components/ui/skeleton";
import { useExperience } from "#/data/experience-view";
import { revealClassName, revealOnView } from "#/reveal-on-view";

export function ExperienceSection({
  onProjectOpen,
}: {
  onProjectOpen?: (element: HTMLAnchorElement) => void;
}) {
  const experience = useExperience();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SectionReveal data-section="experience" id="experience">
      <section aria-labelledby="experience-heading">
        <SectionState
          skeleton={
            <Skeleton aria-label="Loading Experience" className="h-96" />
          }
          state={experience}
        >
          {(engagements) => (
            <>
              <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
                <SectionHeading id="experience-heading" index="04">
                  Experience
                </SectionHeading>
                <div
                  role="group"
                  aria-label="Filter projects"
                  className="flex flex-wrap gap-2"
                >
                  {[{ id: null, heading: "All projects" }, ...engagements].map(
                    ({ id, heading }) => (
                      <Button
                        key={id ?? "all"}
                        aria-pressed={selected === id}
                        variant="outline"
                        className="h-10 rounded-full px-4 text-[13px] text-muted-foreground hover:border-white/25 aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary"
                        onClick={() => setSelected(id)}
                      >
                        {heading}
                      </Button>
                    ),
                  )}
                </div>
              </div>
              <ol className="space-y-16">
                {engagements
                  .filter(({ id }) => !selected || selected === id)
                  .map((engagement) => (
                    <li
                      className="grid gap-x-10 gap-y-3 border-t border-border pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]"
                      key={engagement.id}
                    >
                      <div className="space-y-3 lg:sticky lg:top-32 lg:self-start">
                        <h3 className="text-2xl font-medium tracking-[-0.035em] xl:text-3xl">
                          {engagement.heading}
                        </h3>
                        <p className="font-mono text-[13px] text-primary">
                          {engagement.dateRange}
                        </p>
                        {engagement.location && (
                          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPinIcon
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            {engagement.location}
                          </p>
                        )}
                        {engagement.summary && (
                          <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">
                            {engagement.summary}
                          </p>
                        )}
                      </div>
                      {engagement.projects.length > 0 && (
                        <ul className="grid gap-4 max-lg:pt-4">
                          {engagement.projects.map((project) => (
                            <li
                              className={revealClassName}
                              key={project.id}
                              ref={revealOnView}
                            >
                              <ProjectCard
                                onOpen={onProjectOpen}
                                project={project}
                              />
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
              </ol>
            </>
          )}
        </SectionState>
      </section>
    </SectionReveal>
  );
}
