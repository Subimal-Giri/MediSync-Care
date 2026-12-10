export default function BloodGroupBadge({ group, size = 'md' }) {
  const dims = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-11 w-11 text-sm';
  return (
    <span className={`flex ${dims} shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white`}>
      {group}
    </span>
  );
}
