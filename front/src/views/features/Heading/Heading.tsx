import type { ReactNode } from 'react';
import { JpTxt } from '../../components/Txt/JpTxt';
import { EnTxt } from '../../components/Txt/EnTxt';

interface HeadingProps {
  jpTxt: ReactNode;
  enTxt: ReactNode;
}

export const Heading = ({ jpTxt, enTxt }: HeadingProps) => {
  return (
    <div className="mb-[60px]">
      <JpTxt base={{ as: 'p', color: 'secondary', className: 'mb-4' }}>{jpTxt}</JpTxt>
      <EnTxt base={{ as: 'h2', size: 'large', weight: 'bold', className: 'leading-[135%]', isHeading: true }}>{enTxt}</EnTxt>
    </div>
  );
};
