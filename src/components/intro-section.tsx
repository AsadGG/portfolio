import { SectionHeading } from "#/components/section-heading";
import { SectionReveal } from "#/components/section-reveal";
import { SectionState } from "#/components/section-state";
import { Skeleton } from "#/components/ui/skeleton";
import { useExperience } from "#/data/experience-view";
import { useIntro, useYearsOfExperience } from "#/data/intro-view";
import { useSkillsSection } from "#/data/skills-view";

export function IntroSection() {
  const intro = useIntro();

  return (
    <SectionReveal data-section="about">
      <SectionState skeleton={<IntroSkeleton />} state={intro}>
        {(text) => (
          <section
            aria-labelledby="about"
            className="grid gap-x-16 gap-y-9 lg:grid-cols-[2fr_3fr]"
          >
            <div className="space-y-10 max-lg:contents">
              <SectionHeading id="about" index="01">
                About
              </SectionHeading>
              <AboutStats />
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground [&>p:first-child]:text-foreground sm:text-xl sm:leading-relaxed">
              {text.split(/\n\s*\n/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
      </SectionState>
    </SectionReveal>
  );
}

/**
 * Headline numbers drawn from the other sections. Each one is simply left out
 * until its data loads, so a failure here never adds another Retry button.
 */
function AboutStats() {
  const years = useYearsOfExperience();
  const experience = useExperience();
  const skills = useSkillsSection();

  const stats = [
    ...(years !== undefined
      ? [{ label: "Years of experience", value: `${years}+` }]
      : []),
    ...(experience.status === "ready"
      ? [
          {
            label: "Projects",
            value: String(
              experience.data.reduce(
                (total, engagement) => total + engagement.projects.length,
                0,
              ),
            ),
          },
        ]
      : []),
    ...(skills.status === "ready"
      ? [
          {
            label: "Skills",
            value: String(
              skills.data.reduce(
                (total, category) => total + category.skills.length,
                0,
              ),
            ),
          },
        ]
      : []),
  ];

  if (stats.length === 0) return null;

  return (
    <dl className="grid max-w-sm grid-cols-3 gap-4 max-lg:order-last">
      {stats.map((stat) => (
        <div
          className="flex flex-col-reverse justify-end gap-2"
          key={stat.label}
        >
          <dt className="text-xs leading-snug text-muted-foreground">
            {stat.label}
          </dt>
          <dd className="text-3xl font-medium tracking-tight text-primary tabular-nums sm:text-4xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function IntroSkeleton() {
  return (
    <section
      aria-label="Loading Intro"
      aria-busy="true"
      className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <div className="space-y-4">
        <Skeleton aria-hidden="true" className="h-3 w-16 rounded-full" />
        <Skeleton aria-hidden="true" className="h-12 w-40 rounded-full" />
      </div>
      <div className="space-y-4 lg:pt-10">
        <Skeleton aria-hidden="true" className="h-6 w-full rounded-full" />
        <Skeleton aria-hidden="true" className="h-6 w-[92%] rounded-full" />
        <Skeleton aria-hidden="true" className="h-6 w-[84%] rounded-full" />
        <Skeleton aria-hidden="true" className="h-6 w-[60%] rounded-full" />
      </div>
      <span className="sr-only">Loading Intro</span>
    </section>
  );
}
