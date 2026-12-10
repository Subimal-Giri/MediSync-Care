import { NavLink } from 'react-router-dom';
import { classNames } from '../../utils/helpers';

// items: [{ to, label, icon: LucideIcon }]
export default function Sidebar({ items, title }) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-100 bg-white lg:block">
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col overflow-y-auto px-4 py-6">
        {title && <p className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>}
        <nav className="flex flex-col gap-1">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                classNames(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-ink/70 hover:bg-slate-50 hover:text-ink'
                )
              }
            >
              {Icon && <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />}
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
