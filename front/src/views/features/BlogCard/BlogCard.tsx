import { JpTxt } from '../../components/Txt/JpTxt';
import { Tag } from '../../components/Tag/Tag';
import { Btn } from '../../components/Btn/Btn';
import { limitText } from '../../../functions/limitText';

interface BlogCardProps {
  thumb: string;
  categories?: string[];
  title: string;
  excerpt: string;
  href: string;
}

export const BlogCard = ({ thumb, categories, title, excerpt, href }: BlogCardProps) => {
  return (
    <article>
      <a href={href} className="block rounded-lg overflow-hidden mb-4" target="_blank">
        <img className="w-full aspect-[3/2] object-cover" src={thumb} alt={title} />
      </a>
      <ul className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => {
          return (
            <Tag key={category} as="li" family="en" size="small" className="px-3 py-1">
              {category}
            </Tag>
          );
        })}
      </ul>
      <JpTxt base={{ size: 'large', leading: 'tight', weight: 'bold', className: 'mb-2' }}>{title}</JpTxt>
      <JpTxt base={{ size: 'small', className: 'mb-5' }}>{limitText(excerpt, 30)}</JpTxt>
      <Btn base={{ as: 'a', appearance: 'bordered' }} link={{ href: `${href}`, hasIcn: true, target: '_blank' }}>
        Learn Details
      </Btn>
    </article>
  );
};
