export type CursorTheme = 'dark' | 'light';

export function relativeLuminance(r: number, g: number, b: number): number {
  const normalize = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * normalize(r) + 0.7152 * normalize(g) + 0.0722 * normalize(b);
}

export function parseRgbaColor(
  cssColor: string,
): { r: number; g: number; b: number; a: number } | null {
  const match = cssColor.match(
    /rgba?\(\s*(\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*(\d+(?:\.\d+)?))?\s*\)/i,
  );
  if (!match) return null;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] !== undefined ? Number(match[4]) : 1,
  };
}

export function resolveCursorTheme({
  explicitTheme,
  backgroundColor,
}: {
  explicitTheme?: string | null;
  backgroundColor?: string | null;
}): CursorTheme {
  // On dark surfaces -> return 'light' (ivory cursor); on light surfaces -> return 'dark' (obsidian cursor)
  if (explicitTheme === 'dark') return 'light';
  if (explicitTheme === 'light') return 'dark';

  if (backgroundColor) {
    const parsed = parseRgbaColor(backgroundColor);
    if (parsed && parsed.a > 0.2) {
      const lum = relativeLuminance(parsed.r, parsed.g, parsed.b);
      return lum < 0.32 ? 'light' : 'dark';
    }
  }
  return 'dark';
}
