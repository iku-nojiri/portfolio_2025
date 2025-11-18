import { useContext } from 'react';
import { MenuContext } from '../../../../providers/MenuToggleProvider';
import { IoCloseSharp as CloseBtn } from 'react-icons/io5';

export const BurgerMenuCloseBtn = () => {
  const [isOpen, setIsOpen] = useContext(MenuContext);

  return (
    <button
      type="button"
      aria-label="メニューを閉じる"
      aria-controls=""
      aria-expanded={isOpen}
      className="mb-2.5 p-2.5 cursor-pointer float-right transition-transform duration-200 active:scale-80"
      onClick={() => {
        setIsOpen((prev) => !prev);
      }}
    >
      <CloseBtn className="text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]" aria-hidden="true" focusable="false" size={25} />
    </button>
  );
};
