import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../../../constants/nav_links';

export const HeaderNav = () => {
  const navLinks = Object.fromEntries(NAV_LINKS);

  return (
    <nav id="page-wrap" className="hidden gap-1 lg:flex">
      {Object.keys(navLinks).map((pageName) => (
        <NavLink
          key={pageName}
          to={navLinks[pageName]}
          className={({ isActive }) => `
            rounded-3xl
            px-4 py-2
            font-en font-medium tracking-[0.05em]
            font-base
            text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]
            hover:bg-[var(--bg-light-hover-gray)] dark:hover:bg-slate-800
            active:scale-95
            transition-transform duration-200
            ${isActive && 'text-[var(--color-main)] bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200 pointer-events-none'}
          `}
        >
          {pageName}
        </NavLink>
      ))}
    </nav>
  );
};
