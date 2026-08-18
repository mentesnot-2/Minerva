import type { Person } from "../domain/person";
import { Avatar } from "./Avatar";

export function AvatarStack({ people, limit = 3 }: { people: Person[]; limit?: number }) {
  const visible = people.slice(0, limit); const remaining = Math.max(0, people.length - limit);
  return <div className="avatar-stack" aria-label={`${people.length} members`}>{visible.map((person) => <Avatar key={person.id} person={person} size="small" />)}{remaining > 0 && <span className="avatar-more">+{remaining}</span>}</div>;
}
