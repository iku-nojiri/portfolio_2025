import type { ReactNode } from 'react';
import { tv } from 'tailwind-variants';
import { useState, useRef, useEffect } from 'react';

interface ContainerProps {
  as?: 'section' | 'article' | 'div';
  color?: 'primary' | 'secondary';
  id?: string;
  noPadding?: boolean;
  narrow?: boolean;
  children: ReactNode;
}

const containerStyle = tv({
  base: 'pt-[80px] pb-[95px] px-6 md:pt-[108px] md:pb-[140px] md:px-8',
  variants: {
    color: {
      primary: '',
      secondary: 'bg-[var(--bg-light-secondary)] dark:bg-[var(--bg-dark-secondary)]',
    },
    padding: {
      true: '',
      false: '!pb-0',
    },
  },
});

export const Container = ({ as: Tag = 'div', color = 'primary', id, narrow, children }: ContainerProps) => {
  const [isChained, setIsChained] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentContaienr = containerRef.current;
    const nextContainer = currentContaienr?.nextElementSibling;

    if (nextContainer && nextContainer.className === currentContaienr?.className) {
      setIsChained(true);
    }
  }, []);

  return (
    <Tag ref={containerRef} id={id} className={containerStyle({ color, padding: !isChained })}>
      <div className={`mx-auto ${narrow ? 'max-w-[768px]' : 'max-w-[1536px] lg:w-[80%]'}`}>{children}</div>
    </Tag>
  );
};
