import type { ReactNode } from "react";

export function SectionHeading({
  id,
  index,
  children,
}: {
  id: string;
  index: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <h2
        tabIndex={-1}
        className="text-4xl leading-none font-medium tracking-[-0.045em] sm:text-5xl"
        id={id}
      >
        {children}
      </h2>
      <span aria-hidden="true" className="mt-1 font-mono text-sm text-primary">
        /{index}
      </span>
    </div>
  );
}
