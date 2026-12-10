import { NavLink } from 'react-router-dom';
import { classNames } from '../../utils/helpers';

export default function MobileNav({ items }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-slate-200 bg-white py-2 lg:hidden">
      {items.slice(0, 5).map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            classNames('flex flex-col items-center gap-0.5 px-2 py-1 text-[11px]', isActive ? 'text-brand-600' : 'text-slate-400')
          }
        >
          {Icon && <Icon className="h-5 w-5" />}
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
