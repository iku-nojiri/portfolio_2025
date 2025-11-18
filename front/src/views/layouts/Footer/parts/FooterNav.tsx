import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../../../constants/nav_links';

export const FooterNav = () => {
  const navLinks = Object.fromEntries(NAV_LINKS);
  return (
    <nav className="grid grid-rows-3 grid-flow-col gap-x-5 gap-y-3 sm:col-span-2">
      {Object.keys(navLinks).map((pageName) => (
        <NavLink
          key={pageName}
          to={navLinks[pageName]}
          className={({ isActive }) => `
            block
            font-en tracking-[0.05em]
            font-xs
            text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]
            hover:underline
            whitespace-nowrap
            ${isActive && 'opacity-65 pointer-events-none'}
          `}
        >
          {pageName}
        </NavLink>
      ))}
    </nav>
  );
};
