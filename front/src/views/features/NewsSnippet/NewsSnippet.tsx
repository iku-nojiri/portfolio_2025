import type { ReactNode } from 'react';
import { formatDate } from '../../../functions/formatDate';
import { limitText } from '../../../functions/limitText';
import { EnTxt } from '../../components/Txt/EnTxt';
import { JpTxt } from '../../components/Txt/JpTxt';
import { InfoWithAction } from '../InfoWithAction/InfoWithAction';

interface NewsSnippetProps {
  date: string;
  title: ReactNode;
  excerpt: string;
  slug: string;
  categories?: string[];
}

export const NewsSnippet = ({ date, title, excerpt, slug, categories }: NewsSnippetProps) => {
  return (
    <li className="pb-6 border-b border-b-neutral-500">
      <EnTxt base={{ as: 'time', size: 'small', className: 'block mb-2' }}>{formatDate(date)}</EnTxt>
      <JpTxt base={{ as: 'h3', size: 'large', weight: 'bold', className: 'mb-3' }}>{title}</JpTxt>
      <JpTxt base={{ className: 'mb-10' }}>{limitText(excerpt, 120)}</JpTxt>
      <InfoWithAction tags={categories} link={{ href: `/news/${slug}`, txt: 'Read more' }} />
    </li>
  );
};
