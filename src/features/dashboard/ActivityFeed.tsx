import { activities } from "../../data/activities";
import { people } from "../../data/people";
import { recentActivities } from "../../selectors/activities";
import { personById } from "../../selectors/people";
import { Avatar } from "../../components/Avatar";
import { SectionHeader } from "../../components/SectionHeader";
export function ActivityFeed() { return <section className="activity-panel"><SectionHeader eyebrow="Latest" title="Team activity" /><ol>{recentActivities(activities,4).map((activity) => { const person=personById(people,activity.actorId); return <li key={activity.id}>{person && <Avatar person={person} size="small" />}<p><strong>{person?.name}</strong> {activity.verb} <b>{activity.objectLabel}</b><small>{new Date(activity.occurredAt).toLocaleTimeString("en",{hour:"numeric",minute:"2-digit"})}</small></p></li>; })}</ol></section>; }
