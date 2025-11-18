import type { ReactNode } from 'react';

export const NewsSnippetsContainer = ({ children }: { children: ReactNode }) => {
  return <ul className="space-y-9">{children}</ul>;
};
