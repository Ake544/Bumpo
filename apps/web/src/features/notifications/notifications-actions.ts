export function readUserInitials(fullName: string | undefined): string {
  const name = fullName?.trim();
  if (!name) return 'HT';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || 'HT';
}
