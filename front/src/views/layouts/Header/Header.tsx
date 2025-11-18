import { Logo } from '../../components/Logo/Logo';
import { HeaderBurgerBtn } from './parts/HeaderBurgerBtn';
import { HeaderNav } from './parts/HeaderNav';
import { HeaderInner } from './parts/HeaderInner';
import { HeaderIcns } from './parts/HeaderIcns';

export const Header = () => {
  return (
    <header className="fixed top-0 right-0 left-0 z-[99] pr-4 pl-8 bg-[var(--bg-light-primary)] border-b border-b-neutral-300 dark:bg-[var(--bg-dark-primary)] dark:border-b-gray-800">
      <HeaderInner>
        <Logo className="mr-auto" />
        <HeaderNav />
        <HeaderIcns />
        <HeaderBurgerBtn />
      </HeaderInner>
    </header>
  );
};
