import {
  BlocksIcon,
  CoinsIcon,
  LayersIcon,
  MonitorSmartphoneIcon,
  UsersIcon,
} from "lucide-react";

import { SectionHeading } from "#/components/section-heading";
import { SectionReveal } from "#/components/section-reveal";
import { SectionState } from "#/components/section-state";
import { SpotlightCard } from "#/components/spotlight-card";
import { Skeleton } from "#/components/ui/skeleton";
import { useHighlights } from "#/data/highlights-view";

const icons: Record<string, typeof LayersIcon> = {
  "multi-tenant-platforms": LayersIcon,
  "end-to-end-ownership": BlocksIcon,
  "web-mobile-synergy": MonitorSmartphoneIcon,
  "crypto-web3-expertise": CoinsIcon,
  "leadership-in-integration": UsersIcon,
};

export function HighlightsSection() {
  const highlights = useHighlights();

  return (
    <SectionReveal data-section="highlights" id="highlights">
      <section
        aria-labelledby="highlights-heading"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div className="py-3">
          <SectionHeading id="highlights-heading" index="02">
            Highlights
          </SectionHeading>
        </div>
        <SectionState
          skeleton={
            <>
              {Array.from({ length: 5 }, (_, index) => (
                <Skeleton aria-hidden="true" key={index} className="h-60" />
              ))}
            </>
          }
          state={highlights}
        >
          {(data) =>
            data.map((highlight) => {
              const Icon = icons[highlight.id] ?? LayersIcon;
              return (
                <SpotlightCard
                  key={highlight.id}
                  className="gap-3 rounded-xl p-6 lg:p-7"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="mb-4 size-7 text-primary"
                  />
                  <h3 className="text-xl font-medium tracking-tight">
                    {highlight.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">
                    {highlight.text}
                  </p>
                </SpotlightCard>
              );
            })
          }
        </SectionState>
      </section>
    </SectionReveal>
  );
}
