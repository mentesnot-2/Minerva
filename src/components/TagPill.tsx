import type { Tag } from "../domain/tag";
export function TagPill({ tag }: { tag: Tag }) { return <span className="tag-pill" style={{ "--tag-color":tag.color } as React.CSSProperties}>{tag.name}</span>; }
