import { SectionHeading } from "#/components/section-heading";
import { SectionReveal } from "#/components/section-reveal";
import { SectionState } from "#/components/section-state";
import { Badge } from "#/components/ui/badge";
import { Skeleton } from "#/components/ui/skeleton";
import { useSkillsSection } from "#/data/skills-view";

export function SkillsSection() {
  const skills = useSkillsSection();

  return (
    <SectionReveal data-section="skills">
      <section
        aria-label="Skills"
        className="grid items-start gap-9 lg:grid-cols-[1fr_3fr]"
      >
        <div className="lg:sticky lg:top-32">
          <SectionHeading id="skills" index="03">
            Skills
          </SectionHeading>
        </div>
        <SectionState
          skeleton={<Skeleton aria-label="Loading Skills" className="h-80" />}
          state={skills}
        >
          {(categories) => (
            <div className="divide-y divide-border">
              {categories.map((category) => (
                <section
                  aria-labelledby={`skill-category-${category.id}`}
                  className="grid gap-4 py-5 first:pt-0 last:pb-0 md:grid-cols-[minmax(11rem,30%)_1fr]"
                  key={category.id}
                >
                  <h3
                    className="pt-1 text-base font-medium tracking-tight text-pretty lg:text-lg"
                    id={`skill-category-${category.id}`}
                  >
                    {category.name}
                  </h3>
                  <ul
                    aria-label={`${category.name} Skills`}
                    className="flex flex-wrap gap-2"
                  >
                    {category.skills.map((skill) => (
                      <li key={skill.id}>
                        <Badge
                          className="h-auto min-h-8 max-w-full rounded-md border-white/8 bg-white/4 px-3 py-1 text-[13px] font-normal whitespace-normal text-foreground/85"
                          variant="outline"
                        >
                          {skill.name}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </SectionState>
      </section>
    </SectionReveal>
  );
}
