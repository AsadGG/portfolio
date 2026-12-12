import { type ComponentProps, useLayoutEffect, useRef, useState } from "react";

type RevealState = "pending" | "waiting" | "visible" | "revealed";

export function SectionReveal({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("pending");

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) {
      setState("visible");
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setState("visible");
      return;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      setState("visible");
      return;
    }

    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState("revealed");
          observer.unobserve(element);
        }
      },
      { threshold: 0 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      {...props}
      className={[
        "scroll-mt-18 border-b border-border py-16 md:scroll-mt-20 md:py-20",
        className,
        state === "pending" || state === "waiting"
          ? "translate-y-6 opacity-0"
          : "translate-y-0 opacity-100",
        state === "revealed"
          ? "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          : "transition-none",
        "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
      ]
        .filter(Boolean)
        .join(" ")}
      ref={elementRef}
    >
      {children}
    </div>
  );
}
