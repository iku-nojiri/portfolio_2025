import type { ReactNode } from 'react';

export interface TxtProps {
  children: ReactNode;
  base?: {
    as?: keyof React.JSX.IntrinsicElements;
    color?: 'primary' | 'secondary';
    size?: 'small' | 'base' | 'large' | 'xlarge';
    weight?: 'light' | 'medium' | 'bold';
    leading?: 'tight' | 'normal' | 'relaxed';
    align?: 'left' | 'center' | 'right';
    isHeading?: boolean;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
  };
  link?: {
    href: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
  };
}
