import { Tag } from '../../components/Tag/Tag';
import { Btn } from '../../components/Btn/Btn';

interface IWAProps {
  tags?: string[];
  link: {
    href: string;
    txt: string;
  };
}

export const InfoWithAction = ({ tags, link }: IWAProps) => {
  const { href, txt } = link;
  return (
    <div className="flex justify-between items-center gap-2">
      {tags && (
        <ul className="flex gap-2">
          {tags.map((tag, index) => (
            <Tag key={index} as="li">
              {tag}
            </Tag>
          ))}
        </ul>
      )}
      <Btn base={{ as: 'Link', appearance: 'bordered', family: 'en' }} link={{ href: href, hasIcn: true }}>
        {txt}
      </Btn>
    </div>
  );
};
