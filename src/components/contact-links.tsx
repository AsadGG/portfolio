import { MailIcon, PhoneIcon } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "#/components/brand-icons";
import type { Profile } from "#/data/data-module";

export function ContactLinks({
  profile,
  variant = "hero",
}: {
  profile: Pick<Profile, "email" | "phone" | "github" | "linkedin">;
  variant?: "hero" | "compact";
}) {
  const links = [
    {
      label: "GitHub",
      href: profile.github,
      icon: <GitHubIcon />,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: <LinkedInIcon />,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: <MailIcon aria-hidden="true" />,
    },
    {
      label: profile.phone,
      href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
      icon: <PhoneIcon aria-hidden="true" />,
    },
  ];

  const iconsOnly = variant === "hero";
  return (
    <nav aria-label="Contact links">
      <ul
        className={
          iconsOnly
            ? "flex items-center gap-1 max-[350px]:gap-0 lg:gap-2"
            : "flex flex-wrap items-center gap-x-6 gap-y-4"
        }
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              aria-label={link.label}
              title={link.label}
              className={
                iconsOnly
                  ? "grid size-9 max-[350px]:size-8 place-items-center rounded-full text-[#c4c4c6] transition-colors hover:bg-white/5 hover:text-primary sm:size-10 [&_svg]:size-5"
                  : "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary [&_svg]:size-4"
              }
              href={link.href}
              {...(link.external
                ? { rel: "noopener noreferrer", target: "_blank" }
                : {})}
            >
              {link.icon}
              {!iconsOnly && link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
