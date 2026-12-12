import angular from "simple-icons/icons/angular.svg";
import node from "simple-icons/icons/nodedotjs.svg";
import postgres from "simple-icons/icons/postgresql.svg";
import react from "simple-icons/icons/react.svg";
import tailwind from "simple-icons/icons/tailwindcss.svg";
import typescript from "simple-icons/icons/typescript.svg";

import { useSkillsSection } from "#/data/skills-view";

const marks = [
  { title: "TypeScript", src: typescript },
  { title: "React", src: react },
  { title: "Angular", src: angular },
  { title: "Node.js", src: node },
  { title: "PostgreSQL", src: postgres },
  { title: "Tailwind CSS", src: tailwind },
];

export function TechnologyStrip() {
  const skills = useSkillsSection();
  if (skills.status === "loading")
    return (
      <div
        aria-hidden="true"
        className="h-[174px] min-[440px]:h-[122px] md:h-[94px] lg:h-[102px]"
      />
    );
  if (skills.status === "error") return null;
  const listed = skills.data.flatMap((category) =>
    category.skills.map((skill) => skill.name),
  );
  const technologies = marks.filter((icon) => listed.includes(icon.title));
  if (technologies.length === 0) return null;

  return (
    <ul
      aria-label="Core technologies"
      className="grid grid-cols-2 gap-x-2 gap-y-6 border-y border-border py-8 min-[440px]:grid-cols-3 md:flex md:items-center md:justify-between md:py-9"
    >
      {technologies.map(({ title, src }) => (
        <li
          key={title}
          className="flex items-center justify-center gap-2 text-sm font-semibold tracking-[-0.035em] text-[#a3a3a6] lg:gap-3 lg:text-lg xl:text-xl"
        >
          <img
            aria-hidden="true"
            alt={title}
            src={src}
            className="size-5 opacity-65 invert lg:size-7"
          />
          {title}
        </li>
      ))}
    </ul>
  );
}
