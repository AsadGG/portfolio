import { ArrowDownIcon, MapPinIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { BackgroundLayer } from "#/components/background-layer";
import { ContactLinks } from "#/components/contact-links";
import { Button } from "#/components/ui/button";
import { Skeleton } from "#/components/ui/skeleton";
import type { Profile } from "#/data/data-module";
import { scrollToSection } from "#/sections";
import stack from "#/stack.webp";

const heroClassName =
  "relative isolate flex bg-background flex-col justify-center pt-14 pb-4 sm:pt-18 md:min-h-[clamp(31rem,66svh,44rem)] md:py-20";

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
});

function KarachiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const refresh = () => setTime(localTime.format(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 10000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="border-l border-white/20 pl-4 text-muted-foreground">
      {time} PKT
    </span>
  );
}

export function ProfileHero({ profile }: { profile: Profile }) {
  const emphasis = profile.headline.indexOf(" Software ");

  return (
    <section
      aria-labelledby="profile-name"
      className={heroClassName}
      data-section="hero"
      id="hero"
    >
      <div className="relative z-10 animate-rise motion-reduce:animate-none md:w-3/5">
        <p className="flex items-center gap-4 font-mono text-[11px] tracking-[0.08em] text-[#cccac8] uppercase sm:text-xs">
          <span className="inline-flex items-center gap-2">
            <MapPinIcon aria-hidden="true" className="size-4 text-primary" />
            <span>{profile.location}</span>
          </span>
          <KarachiTime />
        </p>
        <h1
          className="mt-6 -ml-[0.045em] text-[clamp(2rem,11.3vw,4.5rem)] leading-[1.07] font-semibold tracking-[-0.05em] after:ml-[0.035em] after:inline-block after:size-[0.125em] after:rounded-full after:bg-primary md:text-[min(6.25vw,5.5rem)]"
          id="profile-name"
        >
          {profile.name}
        </h1>
        <p className="mt-3 text-[clamp(1.08rem,5vw,1.9rem)] leading-snug font-medium tracking-[-0.028em] md:text-[min(2.45vw,2.15rem)]">
          <span className="text-primary">
            {profile.headline.slice(0, emphasis < 0 ? undefined : emphasis)}
          </span>
          {emphasis >= 0 && profile.headline.slice(emphasis)}
        </p>
        {profile.tagline && (
          <p className="mt-5 max-w-[30em] text-base leading-relaxed text-pretty text-muted-foreground md:w-[85%] lg:text-lg">
            {profile.tagline}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 max-[375px]:gap-x-1 sm:mt-10 sm:gap-x-7 lg:gap-x-9">
          <Button
            className="h-12 gap-3 rounded-full px-5 text-sm max-[375px]:gap-1.5 max-[375px]:px-3 font-semibold hover:bg-[#ff924f] sm:h-13 sm:px-6 sm:text-[15px]"
            onClick={() => scrollToSection("experience")}
            size="lg"
          >
            View projects{" "}
            <ArrowDownIcon
              className="size-4.5 transition-transform motion-safe:group-hover/button:translate-y-0.5"
              aria-hidden="true"
            />
          </Button>
          <div className="relative before:absolute before:top-2 before:-left-3 lg:before:-left-4 before:hidden before:h-6 before:w-px before:bg-white/15 sm:before:block">
            <ContactLinks profile={profile} />
          </div>
        </div>
      </div>
      <div className="pointer-events-none relative -mx-5 mt-3 flex items-center justify-center sm:mx-auto sm:w-full md:absolute md:inset-y-0 md:-right-[6%] md:mt-0 md:w-[54%]">
        <BackgroundLayer />
        <img
          alt="Three layers of black glass and glowing orange code"
          className="relative aspect-square w-full max-w-[24rem] mask-[radial-gradient(closest-side,black_86%,transparent)] mix-blend-screen md:max-w-[min(47vw,64svh,40rem)]"
          fetchPriority="high"
          src={stack}
          width="1254"
          height="1254"
        />
      </div>
    </section>
  );
}

export function ProfileHeroSkeleton() {
  return (
    <output
      aria-busy="true"
      aria-label="Loading Profile"
      className={heroClassName}
    >
      <Skeleton aria-hidden="true" className="h-4 w-60" />
      <Skeleton
        aria-hidden="true"
        className="mt-6 h-[min(10vw,5rem)] w-full md:w-1/2"
      />
      <Skeleton aria-hidden="true" className="mt-5 h-8 w-4/5 md:w-2/5" />
      <Skeleton aria-hidden="true" className="mt-6 h-14 w-4/5 md:w-1/3" />
      <Skeleton aria-hidden="true" className="mt-9 h-12 w-44 rounded-full" />
      <div className="aspect-square w-full max-w-96 md:hidden" />
    </output>
  );
}
