import type { ReactNode } from 'react';

interface GridProps {
  children: ReactNode;
}

export const FooterGridArea = ({ children }: GridProps) => {
  return <div className="mb-10 grid gap-6 md:grid-cols-6">{children}</div>;
};
