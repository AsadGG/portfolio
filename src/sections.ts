export const SECTION_IDS = [
  "hero",
  "about",
  "highlights",
  "skills",
  "experience",
  "education",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function scrollToSection(id: SectionId) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
  if (id === "hero") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const section = document.querySelector(`[data-section="${id}"]`);
  section?.querySelector("h2")?.focus({ preventScroll: true });
  section?.scrollIntoView({ behavior });
}
