import { tv } from 'tailwind-variants';
import { Link } from 'react-router-dom';
import { AUTHOR_NAME_EN } from '../../../env';

interface LogoProps {
  className?: string;
}

const logoStyle = tv({
  base: 'font-en font-[20px] tracking-[0.05em] text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)] font-bold leading-[160%]',
});

export const Logo = ({ className }: LogoProps) => {
  return (
    <Link className={logoStyle({ className })} aria-label="HOMEへ移動する" to="/">
      {AUTHOR_NAME_EN}
      <span className="text-[var(--color-main)] text-[150%]" aria-hidden>
        .
      </span>
    </Link>
  );
};
