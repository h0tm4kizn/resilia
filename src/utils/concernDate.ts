const manilaDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  month: "short",
  day: "numeric",
  year: "numeric",
});
const manilaTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
});
const utcDateOnlyFormatter = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });

export type FormattedConcernDate = { date: string; time?: string };

function isDateOnly(value: string) {
  return !(/[Tt]\d{2}:\d{2}|\s\d{1,2}:\d{2}|[Zz]$|[+-]\d{2}:?\d{2}$/.test(value));
}

export function formatConcernDateTime(value: string | undefined): FormattedConcernDate {
  if (!value || value === "Just now") return { date: "Date unavailable" };

  const isoDateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = isoDateOnly
    ? new Date(Date.UTC(Number(isoDateOnly[1]), Number(isoDateOnly[2]) - 1, Number(isoDateOnly[3])))
    : new Date(value);

  if (Number.isNaN(date.getTime())) return { date: "Date unavailable" };
  if (isoDateOnly && (date.getUTCFullYear() !== Number(isoDateOnly[1]) || date.getUTCMonth() !== Number(isoDateOnly[2]) - 1 || date.getUTCDate() !== Number(isoDateOnly[3]))) {
    return { date: "Date unavailable" };
  }

  if (isDateOnly(value)) return { date: isoDateOnly ? utcDateOnlyFormatter.format(date) : manilaDateFormatter.format(date) };
  return { date: manilaDateFormatter.format(date), time: manilaTimeFormatter.format(date) };
}

export function formatConcernDate(value: string | undefined) {
  const formatted = formatConcernDateTime(value);
  return formatted.time ? `${formatted.date} \u00B7 ${formatted.time}` : formatted.date;
}

export function getConcernDate(value: string | undefined) {
  if (!value || value === "Just now") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
