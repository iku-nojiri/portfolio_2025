import type { ReactNode } from 'react';
import { tv } from 'tailwind-variants';

interface TagProps {
  as?: 'span' | 'li';
  family?: 'jp' | 'en';
  size?: 'small' | 'base';
  className?: string;
  children: ReactNode;
}

const tagStyle = tv({
  base: '\
    inline-flex items-center\
    rounded-4xl\
    outline outline-2 outline-[var(--color-light-primary)] dark:outline-[var(--color-dark-primary)] dark:outline-1 dark:outline-offset-1\
    px-3 py-1.5\
    text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]\
  ',
  variants: {
    family: {
      jp: 'font-jp',
      en: 'font-en',
    },
    size: {
      small: 'text-xs',
      base: 'text-base',
    },
  },
  defaultVariants: {
    family: 'jp',
    size: 'small',
  },
});

export const Tag = ({ as: Tag = 'span', family, size, children, className }: TagProps) => {
  return <Tag className={tagStyle({ family, size, className })}>{children}</Tag>;
};
