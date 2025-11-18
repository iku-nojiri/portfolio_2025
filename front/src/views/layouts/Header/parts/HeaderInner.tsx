import type { ReactNode } from 'react';

interface InnerProps {
  children: ReactNode;
}

export const HeaderInner = ({ children }: InnerProps) => {
  return <div className="flex justify-between items-center gap-7 mx-auto w-full h-[70px] max-w-[1512px] md:py-3">{children}</div>;
};
