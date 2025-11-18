import type { ReactNode } from 'react';
import { EnTxt } from '../../components/Txt/EnTxt';
import { JpTxt } from '../../components/Txt/JpTxt';

interface TimeLineProps {
  time: string;
  txts: Array<ReactNode>;
}

export const TimeLine = ({ time, txts }: TimeLineProps) => {
  return (
    <li>
      <article className="flex flex-col gap-8 align-baseline md:flex-row md:gap-30">
        <EnTxt base={{ as: 'h3', weight: 'bold', color: 'secondary', className: 'whitespace-nowrap' }}>{time}</EnTxt>
        <div className="flex-1 space-y-2 pb-12 border-b border-b-neutral-500">
          {txts.map((txt, index) => (
            <JpTxt key={index} base={{ className: 'pl-7 md:pl-0' }}>
              {txt}
            </JpTxt>
          ))}
        </div>
      </article>
    </li>
  );
};
