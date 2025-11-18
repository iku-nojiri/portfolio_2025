import type { ReactNode } from 'react';
import { LuArrowUpRight as ArrowIcn } from 'react-icons/lu';
import { Link } from 'react-router-dom';

interface TextLinkProps {
  children: ReactNode;
  href: string;
  as?: 'a' | 'Link';
  target?: '_blank' | '_self' | '_parent' | '_top';
  hasIcon?: boolean;
}

export const HasIconLink = ({ children, href, target, hasIcon = true, as = 'a' }: TextLinkProps) => {
  const classStr = 'inline-flex items-center gap-0.5 text-[var(--color-main)] underline cursor-pointer dark:text-[var(--color-main-secondary)] dark:font-normal';

  const innerContent = (
    <>
      {children} {hasIcon && <ArrowIcn size={15} aria-hidden={true} />}
    </>
  );

  if (as === 'Link') {
    return (
      <Link to={href} className={classStr}>
        {innerContent}
      </Link>
    );
  }

  return (
    <a href={href} target={target} className={classStr}>
      {innerContent}
    </a>
  );
};
