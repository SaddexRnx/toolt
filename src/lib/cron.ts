// Standard 5-field cron: validation and upcoming run times (local time).
const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
const DAYS = "sun mon tue wed thu fri sat".split(" ");

function parseField(
  raw: string,
  min: number,
  max: number,
  label: string,
  names?: string[],
  offset = 0,
): Set<number> {
  const bad = () => new Error(`Invalid ${label} field "${raw}"`);
  const num = (s: string) => {
    const named = names ? names.indexOf(s.toLowerCase()) : -1;
    const n = named >= 0 ? named + offset : /^\d+$/.test(s) ? Number(s) : NaN;
    if (!(n >= min && n <= max)) throw bad();
    return n;
  };
  const out = new Set<number>();
  for (const part of raw.split(",")) {
    const [range, stepRaw, extra] = part.split("/");
    const step = stepRaw === undefined ? 1 : /^\d+$/.test(stepRaw) ? Number(stepRaw) : 0;
    if (extra !== undefined || step < 1) throw bad();
    let from = min;
    let to = max;
    if (range !== "*") {
      const ends = range.split("-");
      if (ends.length > 2) throw bad();
      from = num(ends[0]);
      to = ends.length === 2 ? num(ends[1]) : stepRaw === undefined ? from : max;
      if (from > to) throw bad();
    }
    for (let n = from; n <= to; n += step) out.add(n);
  }
  return out;
}

export function nextCronRuns(expr: string, count = 5, after = new Date()): string[] {
  const parts = expr.trim().split(/\s+/);
  const minutes = parseField(parts[0], 0, 59, "minute");
  const hours = parseField(parts[1], 0, 23, "hour");
  const dom = parseField(parts[2], 1, 31, "day-of-month");
  const months = parseField(parts[3], 1, 12, "month", MONTHS, 1);
  const dow = parseField(parts[4], 0, 7, "day-of-week", DAYS);
  if (dow.has(7)) dow.add(0);
  // Cron rule: when both day fields are restricted, either one may match.
  const either = !parts[2].startsWith("*") && !parts[4].startsWith("*");
  const pad = (n: number) => String(n).padStart(2, "0");
  const out: string[] = [];
  const day = new Date(after.getFullYear(), after.getMonth(), after.getDate());
  // Nine years covers 29 February across a skipped leap year.
  for (let i = 0; i < 366 * 9 && out.length < count; i++, day.setDate(day.getDate() + 1)) {
    if (!months.has(day.getMonth() + 1)) continue;
    const a = dom.has(day.getDate());
    const b = dow.has(day.getDay());
    if (either ? !(a || b) : !(a && b)) continue;
    for (let h = 0; h < 24 && out.length < count; h++) {
      if (!hours.has(h)) continue;
      for (let m = 0; m < 60 && out.length < count; m++) {
        if (!minutes.has(m)) continue;
        const t = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
        if (t <= after) continue;
        out.push(
          `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())} ${pad(h)}:${pad(m)}`,
        );
      }
    }
  }
  return out;
}
