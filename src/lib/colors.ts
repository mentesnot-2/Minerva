const hexPattern = /^#[0-9a-f]{6}$/i;

export function isHexColor(value: string): boolean { return hexPattern.test(value); }

export function withAlpha(hex: string, alpha: number): string {
  if (!isHexColor(hex)) throw new TypeError("Expected a six-digit hex color");
  const channel = Math.round(Math.min(Math.max(alpha, 0), 1) * 255).toString(16).padStart(2, "0");
  return `${hex}${channel}`;
}
