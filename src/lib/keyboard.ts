export function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

export function matchesShortcut(event: KeyboardEvent, key: string, modifier = true): boolean {
  return event.key.toLowerCase() === key.toLowerCase() && (!modifier || event.metaKey || event.ctrlKey);
}
