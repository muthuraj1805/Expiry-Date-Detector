/**
 * Calculate the number of days remaining until an expiry date
 * @param expiryDate - ISO string format date
 * @returns number of days remaining
 *   - positive number if days left
 *   - 0 if today is the expiry date
 *   - negative if expired
 */
export function getDaysRemaining(expiryDate: string): number {
  // Parse the expiry date from ISO string
  const expiry = new Date(expiryDate);

  // Get today's date at midnight (start of day)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Set expiry date to midnight (start of day) for accurate day comparison
  expiry.setHours(0, 0, 0, 0);

  // Calculate difference in milliseconds
  const timeDifference = expiry.getTime() - today.getTime();

  // Convert milliseconds to days (1 day = 1000ms * 60s * 60m * 24h)
  const daysRemaining = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  return daysRemaining;
}
