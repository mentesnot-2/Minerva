import type { Person } from "../domain/person";

export function Avatar({ person, size = "medium" }: { person: Pick<Person,"name"|"initials"|"color">; size?: "small"|"medium"|"large" }) {
  return <span className={`avatar avatar-${size}`} style={{ backgroundColor:person.color }} role="img" aria-label={person.name}>{person.initials}</span>;
}
