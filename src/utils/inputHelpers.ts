/**
 * Sanitizes integer input to allow only digits, or empty string
 * @param raw Raw input string from user
 * @returns Sanitized string containing only digits, or empty string
 */
export const sanitizeIntInput = (raw: string): string => {
  if (raw === "") {
    return "";
  }
  // Remove all non-digit characters
  return raw.replace(/\D/g, "");
};

/**
 * Converts a string to a number, using 0 as fallback for empty strings
 * @param s String value to convert
 * @returns Number value (0 if empty string)
 */
export const toNumber = (s: string): number => {
  const trimmed = s.trim();
  if (trimmed === "") {
    return 0;
  }
  const num = Number(trimmed);
  return isNaN(num) ? 0 : num;
};

