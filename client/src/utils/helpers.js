export function classNames(...values) {
  return values.filter(Boolean).join(' ');
}

export function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
