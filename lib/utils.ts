const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
}

/**
 * Deterministic date formatting (no Intl/timezone dependence), so server and
 * client render identical strings.
 */
export function formatDate(iso: string, style: "long" | "short" = "long") {
  const { y, m, d } = parts(iso);
  const month = style === "long" ? MONTHS[m] : MONTHS[m].slice(0, 3);
  return `${d} ${month} ${y}`;
}

export function formatDateRange(start: string, end: string) {
  const a = parts(start);
  const b = parts(end);
  if (a.y === b.y) {
    return `${a.d} ${MONTHS[a.m]} – ${b.d} ${MONTHS[b.m]} ${b.y}`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Normalise text for accent- and case-insensitive search. */
export function normalise(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function matchesQuery(query: string, fields: Array<string | undefined>) {
  const q = normalise(query.trim());
  if (!q) return true;
  const haystack = normalise(fields.filter(Boolean).join(" "));
  return q.split(/\s+/).every((term) => haystack.includes(term));
}
