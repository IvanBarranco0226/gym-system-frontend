/**
 * Utility to handle dates without timezone shifts
 */

/**
 * Formats a YYYY-MM-DD string to a localized date string safely
 */
export const formatLocalDate = (dateStr: string | undefined): string => {
  if (!dateStr) return 'N/A';
  
  // Split the YYYY-MM-DD string
  const [year, month, day] = dateStr.split('-').map(Number);
  
  // Create a date using local time (month is 0-indexed)
  const date = new Date(year, month - 1, day);
  
  return date.toLocaleDateString();
};

/**
 * Returns today's date in YYYY-MM-DD format in local time
 */
export const getLocalToday = (): string => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
