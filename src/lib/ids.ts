export function slugify(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function createId(prefix: string, random = Math.random): string {
  return `${slugify(prefix)}-${random().toString(36).slice(2, 10)}`;
}
