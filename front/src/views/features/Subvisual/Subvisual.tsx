import type { ReactNode } from 'react';
import { EnTxt } from '../../components/Txt/EnTxt';

interface SubvisualProps {
  heading: ReactNode;
  leadArea?: ReactNode;
}

export const Subvisual = ({ heading, leadArea }: SubvisualProps) => {
  const leadAreaEl = leadArea && leadArea;

  return (
    <section className="flex flex-col justify-center items-center px-6 h-[70vh] md:px-8">
      <EnTxt base={{ as: 'h1', weight: 'bold', align: 'center', isHeading: true, className: 'text-[65px] leading-[110%] md:text-[79px]' }}>{heading}</EnTxt>
      {leadAreaEl}
    </section>
  );
};
