export const DEFAULT_ARTICLE_TOPIC = "Engineering";

const MONTH_INDEX_BY_NAME: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function toIsoDate(year: number, monthIndex: number, day: number): string | null {
  const date = new Date(Date.UTC(year, monthIndex, day, 12, 0, 0));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== monthIndex ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date.toISOString();
}

export function parsePublicationDate(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const monthNameMatch = /^([A-Za-z]{3,9})\s+(\d{1,2}),\s*(\d{4})$/.exec(trimmed);
  if (monthNameMatch) {
    const monthIndex =
      MONTH_INDEX_BY_NAME[monthNameMatch[1].slice(0, 3).toLowerCase()];
    if (monthIndex === undefined) return null;

    return toIsoDate(
      Number(monthNameMatch[3]),
      monthIndex,
      Number(monthNameMatch[2]),
    );
  }

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return toIsoDate(
      Number(isoMatch[1]),
      Number(isoMatch[2]) - 1,
      Number(isoMatch[3]),
    );
  }

  return null;
}
