export function rupee(value: number): string {
  return '₹' + value.toLocaleString('en-IN');
}

export function compactRupee(value: number): string {
  if (value >= 100000) {
    return '₹' + (value / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
  }
  if (value >= 1000) {
    return '₹' + Math.round(value / 1000) + 'k';
  }
  return rupee(value);
}

export function initials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
