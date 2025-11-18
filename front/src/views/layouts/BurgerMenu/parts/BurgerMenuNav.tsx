import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../../../constants/nav_links';
import { useContext } from 'react';
import { MenuContext } from '../../../../providers/MenuToggleProvider';

export const BurgerMenuNav = () => {
  const navLinksForBurger = Object.fromEntries(NAV_LINKS);
  const [, setIsOpen] = useContext(MenuContext);

  return (
    <nav id="page-wrap" className="clear-both space-y-3 overflow-hidden mb-1.5">
      {Object.keys(navLinksForBurger).map((pageName) => (
        <NavLink
          key={pageName}
          to={navLinksForBurger[pageName]}
          onClick={() => {
            setIsOpen(false);
          }}
          className={({ isActive }) => `
            block
            rounded-3xl
            px-5 py-2
            font-en font-medium tracking-[0.05em]
            text-[18px]
            text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]
            hover:bg-[var(--bg-light-hover-gray)] dark:hover:bg-slate-800
            active:scale-95
            duration-150
            ${isActive && 'text-[var(--color-main)] bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200 pointer-events-none'}
          `}
        >
          {pageName}
        </NavLink>
      ))}
    </nav>
  );
};
