import { useContext } from 'react';
import { MenuContext } from '../../../../providers/MenuToggleProvider';
import { GiHamburgerMenu as BurgerBtn } from 'react-icons/gi';

export const HeaderBurgerBtn = () => {
  const [isOpen, setIsOpen] = useContext(MenuContext);

  return (
    <button
      type="button"
      aria-label="メニューを開く"
      aria-controls=""
      aria-expanded={isOpen}
      className="p-4 cursor-pointer lg:hidden duration-200 active:scale-85"
      onClick={() => {
        setIsOpen((prev) => !prev);
      }}
    >
      <BurgerBtn className="w-6 h-6 text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]" aria-hidden="true" focusable="false" />
    </button>
  );
};
