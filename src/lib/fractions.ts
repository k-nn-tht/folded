const FRACTION_MAP: Record<string, number> = {
  "1/8": 0.125,
  "1/4": 0.25,
  "1/3": 1 / 3,
  "1/2": 0.5,
  "2/3": 2 / 3,
  "3/4": 0.75
};

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function parseFraction(value: string): number | null {
  const normalized = value.trim().replace(/\s+/g, " ");

  if (!normalized) {
    return null;
  }

  if (/^\d+(\.\d+)?$/.test(normalized)) {
    return Number(normalized);
  }

  if (FRACTION_MAP[normalized] !== undefined) {
    return FRACTION_MAP[normalized];
  }

  const mixedMatch = normalized.match(/^(\d+)\s+(\d+)\/(\d+)$/);

  if (mixedMatch) {
    const [, whole, numerator, denominator] = mixedMatch;
    return Number(whole) + Number(numerator) / Number(denominator);
  }

  const fractionMatch = normalized.match(/^(\d+)\/(\d+)$/);

  if (fractionMatch) {
    const [, numerator, denominator] = fractionMatch;
    return Number(numerator) / Number(denominator);
  }

  return null;
}

export function formatFraction(value: number): string {
  if (Number.isInteger(value)) {
    return String(value);
  }

  const rounded = Math.round(value * 100) / 100;

  for (const [fraction, decimal] of Object.entries(FRACTION_MAP)) {
    if (Math.abs(rounded - decimal) < 0.01) {
      return fraction;
    }
  }

  const whole = Math.floor(rounded);
  const remainder = rounded - whole;
  const denominator = 8;
  const numerator = Math.round(remainder * denominator);

  if (numerator > 0) {
    const divisor = gcd(numerator, denominator);
    const simplified = `${numerator / divisor}/${denominator / divisor}`;
    return whole > 0 ? `${whole} ${simplified}` : simplified;
  }

  return rounded.toFixed(2).replace(/\.00$/, "");
}
