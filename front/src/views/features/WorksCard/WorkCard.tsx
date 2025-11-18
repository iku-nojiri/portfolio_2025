import { Link } from 'react-router-dom';
import { JpTxt } from '../../components/Txt/JpTxt';
import { Btn } from '../../components/Btn/Btn';

interface WorkCardProps {
  thumb: string;
  thumbForRetina?: string;
  categories?: string[];
  title: string;
  href: string;
}

export const WorkCard = ({ thumb, thumbForRetina, title, href }: WorkCardProps) => {
  return (
    <article>
      <Link to={`/works/${href}`} className="block rounded-lg overflow-hidden mb-5">
        <img src={thumb} srcSet={`${thumbForRetina} 2x`} alt={title} />
      </Link>
      <JpTxt base={{ size: 'large', leading: 'tight', weight: 'bold', className: 'mb-5.5' }}>{title}</JpTxt>
      <Btn base={{ as: 'Link', appearance: 'bordered', family: 'en' }} link={{ href: `/works/${href}`, hasIcn: true }}>
        Learn Details
      </Btn>
    </article>
  );
};
