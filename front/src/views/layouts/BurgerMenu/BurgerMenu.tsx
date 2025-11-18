import { useContext, useEffect } from 'react';
import { MenuContext } from '../../../providers/MenuToggleProvider';
import { BREAK_POINT } from '../../../constants/breakpoint';
import { onBreakpoint } from '../../../functions/onBreakpoint';
import { stack as MenuContainer } from 'react-burger-menu';
import { BurgerMenuNav } from './parts/BurgerMenuNav';
import { BurgerMenuCloseBtn } from './parts/BurgerMenuCloseBtn';
import { BurgerIcns } from './parts/BurgerIcns';
import './parts/style.css';

export const BurgerMenu = () => {
  const [isOpen, setisOpen] = useContext(MenuContext);

  function closeMenuOnResize() {
    setisOpen(false);
  }

  useEffect(() => {
    onBreakpoint(`(max-width: ${BREAK_POINT.get('maxWidth')}px)`, closeMenuOnResize);
  }, []);

  return (
    <MenuContainer pageWrapId={'page-wrap'} isOpen={isOpen} right id="bm-menu-wrap" className="bg-[var(--bg-light-primary)] dark:bg-[var(--bg-dark-primary)] px-6 py-4">
      <BurgerMenuCloseBtn />
      <BurgerMenuNav />
      <BurgerIcns />
    </MenuContainer>
  );
};
