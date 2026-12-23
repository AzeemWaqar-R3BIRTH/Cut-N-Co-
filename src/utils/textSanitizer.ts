const DISALLOWED_DASH_REGEX = /[-–—]/;

export function hasDisallowedDash(text: string): boolean {
  return DISALLOWED_DASH_REGEX.test(text);
}

const SKIP_KEYS = new Set([
  'href',
  'url',
  'mapsUrl',
  'instagramUrl',
  'websiteUrl',
  'whatsappHref',
  'telHref',
  'mailtoHref',
  'image',
  'logoLight',
  'logoDark',
  'id',
  'connectedTo',
]);

export function findDisallowedDashViolations(
  value: unknown,
  path = 'root',
): string[] {
  const violations: string[] = [];
  if (typeof value === 'string') {
    if (hasDisallowedDash(value)) {
      violations.push(`${path}: "${value}"`);
    }
    return violations;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      violations.push(
        ...findDisallowedDashViolations(item, `${path}[${index}]`),
      );
    });
    return violations;
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, entry] of Object.entries(value)) {
      if (SKIP_KEYS.has(key)) continue;
      violations.push(
        ...findDisallowedDashViolations(entry, `${path}.${key}`),
      );
    }
  }
  return violations;
}
