import type { ReactNode } from 'react';

export const TimeLineTable = ({ children }: { children: ReactNode }) => {
  return <ul className="space-y-12">{children}</ul>;
};
