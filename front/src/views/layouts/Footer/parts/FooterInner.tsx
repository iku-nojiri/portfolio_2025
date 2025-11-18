import type { ReactNode } from 'react';

interface InnerProps {
  children: ReactNode;
}

export const FooterInner = ({ children }: InnerProps) => {
  return <div className="pt-12 pb-5 mx-auto max-w-[1920px]">{children}</div>;
};
