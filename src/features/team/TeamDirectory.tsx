import { people } from "../../data/people";
import { tasks } from "../../data/tasks";
import { workloadForPerson } from "../../selectors/tasks";
import { Avatar } from "../../components/Avatar";
import { Card } from "../../components/Card";
import { PageHeader } from "../../components/PageHeader";
export function TeamDirectory() { return <><PageHeader eyebrow="People" title="Team" description="See expertise, location, availability, and active research workload." /><div className="team-grid">{people.map((person) => { const load=workloadForPerson(tasks,person.id); return <Card className="person-card" key={person.id}><Avatar person={person} size="large" /><h2>{person.name}</h2><p>{person.title}</p><dl><div><dt>Role</dt><dd>{person.role}</dd></div><div><dt>Timezone</dt><dd>{person.timezone}</dd></div><div><dt>Active points</dt><dd>{load}</dd></div></dl><a href={`mailto:${person.email}`}>{person.email}</a></Card>; })}</div></>; }
