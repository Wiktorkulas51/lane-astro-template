/**
 * Category labels in content can be descriptive ("B with priority"), so the filter id comes from
 * the first part only. Shared by the departures board and the next start card in the mobile menu.
 */
export const departureCategoryId = (label: string) => {
  const head = label.trim().toUpperCase();
  if (head.startsWith('B+E')) return 'be';
  return head.charAt(0).toLowerCase();
};

/** Splits "9 Nov 2026" into the day and month shown large and the year shown small. */
export const splitDepartureDate = (date: string) => {
  const parts = date.split(' ');
  return { day: parts.slice(0, 2).join(' '), year: parts.slice(2).join(' ') };
};
