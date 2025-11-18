import type { ReactNode } from 'react';
import { tv } from 'tailwind-variants';
import { LuArrowUpRight as ArrowIcn } from 'react-icons/lu';
import { Link } from 'react-router-dom';

interface BtnProps {
  children: ReactNode;
  base?: {
    as?: 'button' | 'a' | 'Link';
    family?: 'jp' | 'en';
    appearance?: 'filled' | 'bordered';
    disable?: boolean;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
  };
  link?: {
    href: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    hasIcn?: boolean;
  };
}

const btnStyle = tv({
  base: `
    inline-flex items-center gap-1.5
    rounded-md
    px-3.5 py-2.5
    leading-[100%] tracking-[0.06em]
    text-xs font-normal
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
    active:scale-95
    transition-transform duration-200
  `,
  variants: {
    family: {
      jp: 'font-jp',
      en: 'font-en',
    },
    appearance: {
      filled: 'border-2 border-[var(--color-main)] shadow-sm bg-[var(--color-main)] hover:bg-[var(--color-main-secondary)] hover:border-[var(--color-main-secondary)] text-white',
      bordered: 'outline outline-2 dark:outline-1 outline-[var(--color-light-primary)] dark:outline-[var(--color-dark-primary)] dark:outline-offset-1 text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)] hover:opacity-50',
    },
    disable: {
      true: 'pointer-events-none opacity-70',
      false: 'pointer-events-auto cursor-pointer opacity-100',
    },
  },
  defaultVariants: {
    family: 'jp',
    appearance: 'filled',
    disable: false,
  },
});

export const Btn = ({ children, base, link }: BtnProps) => {
  const { as: Tag = 'button', family, appearance, disable, type = 'button', className } = base ?? {};
  const classStr = btnStyle({ family, appearance, disable, className });
  const innerContent = (
    <>
      {children}
      {link?.hasIcn && <ArrowIcn size={15} aria-hidden={true} />}
    </>
  );

  if (Tag === 'a') {
    return (
      <a href={link?.href} target={link?.target} className={classStr}>
        {innerContent}
      </a>
    );
  }

  if (Tag === 'Link') {
    return (
      <Link to={link?.href ?? ''} className={classStr}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button className={classStr} disabled={disable} type={type}>
      {innerContent}
    </button>
  );
};
