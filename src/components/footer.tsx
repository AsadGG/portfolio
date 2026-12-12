import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react";

import { ContactLinks } from "#/components/contact-links";
import { SectionState } from "#/components/section-state";
import { Button } from "#/components/ui/button";
import { Skeleton } from "#/components/ui/skeleton";
import { useProfile } from "#/data/profile-view";
import { scrollToSection } from "#/sections";

export function Footer() {
  const profile = useProfile();

  return (
    <footer className="bg-[radial-gradient(ellipse_at_50%_115%,#ff782e14,transparent_75%)]">
      <div className="mx-auto w-page pt-20 pb-10 md:pt-28">
        <SectionState
          compact
          skeleton={<Skeleton aria-label="Loading footer" className="h-60" />}
          state={profile}
        >
          {(data) => (
            <>
              <div className="flex flex-col items-center gap-6 pb-20 md:pb-28">
                <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                  Get in touch
                </p>
                <a
                  className="group flex items-center gap-3 text-[clamp(3.25rem,8vw,7rem)] leading-none font-medium tracking-[-0.055em] text-foreground hover:text-foreground"
                  href={`mailto:${data.email}`}
                >
                  Let’s talk
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="size-[0.9em] text-primary transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                    strokeWidth={1.6}
                  />
                </a>
                <a
                  className="text-xl tracking-tight hover:underline"
                  href={`mailto:${data.email}`}
                >
                  {data.email}
                </a>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-center gap-6 border-t border-border pt-8 lg:grid-cols-[1fr_auto_auto]">
                <p className="text-sm">
                  © {new Date().getFullYear()} {data.name}
                </p>
                <div className="max-lg:col-span-full max-lg:row-start-2">
                  <ContactLinks profile={data} variant="compact" />
                </div>
                <Button
                  aria-label="Back to top"
                  className="size-11 rounded-full border-white/15 hover:border-primary hover:text-primary"
                  onClick={() => scrollToSection("hero")}
                  size="icon-lg"
                  variant="outline"
                >
                  <ArrowUpIcon aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </SectionState>
      </div>
    </footer>
  );
}
