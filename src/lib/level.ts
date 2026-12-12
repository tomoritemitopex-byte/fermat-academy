// Pure level curve — no database, no framework imports, safe to property-test
// directly (TOM-32). Moved verbatim from src/lib/auth.ts.
export function getLevel(xp: number): number {
  const levels = [0, 500, 1500, 3500, 7000, 15000, 31000, 63000];
  for (let i = 0; i < levels.length; i++) {
    if (xp < levels[i]) return i;
  }
  return levels.length;
}
