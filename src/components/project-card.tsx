import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";

import { SpotlightCard } from "#/components/spotlight-card";
import { Badge } from "#/components/ui/badge";
import type { ExperienceProject } from "#/data/data-module";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: ExperienceProject;
  onOpen?: (element: HTMLAnchorElement) => void;
}) {
  return (
    <Link
      aria-label={`Open ${project.name}`}
      className="group/project block rounded-xl text-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      data-project-link={project.id}
      onClick={(event) => onOpen?.(event.currentTarget)}
      resetScroll={false}
      search={(previous) => ({
        ...previous,
        project: project.id,
        part: undefined,
      })}
      to="/"
    >
      <SpotlightCard className="gap-x-6 gap-y-2 rounded-xl p-4 sm:grid sm:grid-cols-[29%_1fr_auto] sm:grid-rows-[auto_auto_auto] sm:p-5">
        {project.thumbnail && (
          <div className="relative mb-2 aspect-video overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_bottom,#383532,#1d1c1b)] sm:row-span-full sm:mb-0 sm:aspect-auto sm:min-h-36">
            <img
              alt={project.thumbnail.alt}
              className="absolute inset-0 size-full object-contain data-[landscape=true]:object-cover data-[landscape=true]:object-top transition-transform duration-500 group-hover/project:scale-[1.04] motion-reduce:transition-none"
              onLoad={({ currentTarget: image }) => {
                image.dataset.landscape = String(
                  image.naturalWidth > image.naturalHeight,
                );
              }}
              decoding="async"
              loading="lazy"
              src={project.thumbnail.cardSrc ?? project.thumbnail.src}
            />
          </div>
        )}
        <div className="pr-7 sm:col-start-2 sm:pr-0">
          <h4 className="text-lg font-semibold tracking-tight transition-colors group-hover/project:text-primary">
            {project.name}
          </h4>
          {project.clientName && (
            <p className="mt-1 text-xs text-muted-foreground">
              Client: {project.clientName}
            </p>
          )}
        </div>
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-5 text-primary transition-transform group-hover/project:translate-x-0.5 group-hover/project:-translate-y-0.5 max-sm:absolute max-sm:right-4 max-sm:bottom-4 sm:col-start-3 sm:row-start-1"
        />
        <p className="line-clamp-2 leading-relaxed text-muted-foreground sm:col-span-2 sm:col-start-2">
          {project.summary}
        </p>
        <ul
          aria-label={`Skills used in ${project.name}`}
          className="flex flex-wrap content-start gap-1.5 pt-2 max-sm:pr-7 sm:col-span-2 sm:col-start-2"
        >
          {project.skills.map((skill) => (
            <li key={skill}>
              <Badge
                className="h-auto min-h-6 rounded-md bg-white/6 text-[11px] font-normal whitespace-normal text-foreground/85"
                variant="secondary"
              >
                {skill}
              </Badge>
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </Link>
  );
}
