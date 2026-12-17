import { Link } from "react-router-dom";
import type { LinkItem } from "./content";

export function MentorLink({ person }: { person: LinkItem }) {
  return <a className="mentor-link" href={person.href}>{person.label}</a>;
}

export function LinkRow({ links }: { links: LinkItem[] }) {
  return (
    <div className="link-row">
      {links.map(({ label, href }) =>
        href.startsWith("/") ? (
          <Link key={href} to={href}>{label}</Link>
        ) : (
          <a key={href} href={href}>{label}</a>
        )
      )}
    </div>
  );
}
