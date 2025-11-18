import { tv } from 'tailwind-variants';
import type { TxtProps } from './type/TxtProps';

const txtStyle = tv({
  base: 'font-jp tracking-[0.05em]',
  variants: {
    as: {
      a: '',
      button: '',
    },
    color: {
      primary: 'text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)]',
      secondary: 'text-[var(--color-light-secondary)] dark:text-[var(--color-dark-secondary)]',
    },
    size: {
      small: 'text-sm',
      base: 'text-base',
      large: 'text-[22px]',
      xlarge: 'text-[32px]',
    },
    weight: {
      light: 'font-light',
      medium: 'font-normal',
      bold: 'font-medium',
    },
    leading: {
      tight: 'leading-[150%]',
      normal: 'leading-[160%]',
      relaxed: 'leading-[180%]',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'base',
    weight: 'medium',
    leading: 'normal',
  },
});

export const JpTxt = ({ children, base, link }: TxtProps) => {
  const { as: Tag = 'p', color, size, weight, leading, align, type, className } = base ?? {};
  const linkAttr =
    Tag === 'a' && link
      ? {
          href: link.href,
          target: link.target,
        }
      : {};

  const btnAttr =
    Tag === 'button' && type
      ? {
          type: type,
        }
      : {};

  return (
    <Tag className={txtStyle({ color, size, weight, leading, align, className })} {...linkAttr} {...(btnAttr as any)}>
      {children}
    </Tag>
  );
};
