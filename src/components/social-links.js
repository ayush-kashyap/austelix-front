import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { SOCIAL_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";

const SOCIALS = [
  { icon: faLinkedinIn, label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { icon: faInstagram, label: "Instagram", href: SOCIAL_LINKS.instagram },
];

export default function SocialLinks({ className }) {
  return (
    <ul className={cn("flex gap-2.5", className)}>
      {SOCIALS.map(({ icon, label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Austelix on ${label}`}
            className="ax-focus grid h-11 w-11 place-items-center rounded-[10px] border border-line transition-colors hover:border-ink-2 hover:bg-surface"
          >
            <FontAwesomeIcon icon={icon} width={18} height={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
