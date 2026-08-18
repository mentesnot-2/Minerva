import type { Person } from "../domain/person";
import { sortBy } from "../lib/sort";

export function activePeople(items: Person[]): Person[] { return sortBy(items.filter((person) => person.active), (person) => person.name); }
export function personById(items: Person[], id?: string): Person | undefined { return items.find((person) => person.id === id); }
export function peopleByIds(items: Person[], ids: string[]): Person[] { const wanted = new Set(ids); return items.filter((person) => wanted.has(person.id)); }
