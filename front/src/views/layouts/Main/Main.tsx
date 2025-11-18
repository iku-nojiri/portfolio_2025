import type { ReactNode } from 'react';
import { tv } from 'tailwind-variants';

interface MainProps {
  children: ReactNode;
  className?: string;
}

const mainStyle = tv({
  base: 'pt-[70px]',
});

export const Main = ({ children, className }: MainProps) => {
  return <main className={mainStyle({ className })}>{children}</main>;
};
