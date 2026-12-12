import { cn } from "cn";
import { ArrowUpRightIcon, MenuIcon } from "lucide-react";

import { Button, buttonVariants } from "#/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import { useProfile } from "#/data/profile-view";
import monogram from "#/monogram.svg";
import { SECTION_IDS, scrollToSection } from "#/sections";
import { useActiveSection } from "#/use-active-section";

const sections = SECTION_IDS.filter((id) => id !== "hero").map((id) => ({
  id,
  label: id[0].toUpperCase() + id.slice(1),
}));

export function StickyHeader() {
  const profile = useProfile();
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-17 w-page items-center justify-between lg:grid md:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Button
          aria-label={
            profile.status === "ready" ? profile.data.name : "Back to top"
          }
          className="h-11 w-fit p-0 hover:bg-transparent hover:opacity-80"
          onClick={() => scrollToSection("hero")}
          variant="ghost"
        >
          <img alt="AR monogram" className="w-12 md:w-14" src={monogram} />
        </Button>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-8">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Button
                  aria-current={active === id || undefined}
                  className="relative h-10 px-1 text-sm font-medium text-[#b8b8bb] after:absolute after:inset-x-1 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-primary after:transition-transform hover:bg-transparent hover:text-white aria-current:text-white aria-current:after:scale-x-100 lg:text-[15px]"
                  onClick={() => scrollToSection(id)}
                  variant="ghost"
                >
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3 justify-self-end">
          {profile.status === "ready" && (
            <a
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 gap-2.5 rounded-full border-white/20 px-4 text-sm text-foreground hover:border-primary/60 hover:bg-primary/5 sm:h-11 sm:px-5",
              )}
              href={`mailto:${profile.data.email}`}
            >
              Let’s talk{" "}
              <ArrowUpRightIcon
                aria-hidden="true"
                className="size-4.5 text-primary"
              />
            </a>
          )}
          <nav aria-label="Sections" className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open section menu"
                className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-white/8"
              >
                <MenuIcon aria-hidden="true" className="size-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-52 rounded-xl border bg-popover p-2"
              >
                {sections.map(({ id, label }) => (
                  <DropdownMenuItem
                    key={id}
                    aria-current={active === id || undefined}
                    className="h-11 px-4 text-base aria-current:text-primary"
                    onClick={() => scrollToSection(id)}
                  >
                    {label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left animate-scroll-progress bg-primary"
      />
    </header>
  );
}
