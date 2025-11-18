import { getHostForRest } from '../../../functions/getHostForRest';
import { useFetchData } from '../../../hooks/useFetchData';
import { BlogCard } from './BlogCard';
import { BeatLoader as LoadingAnimation } from 'react-spinners';

interface BlogCardsProps {
  resent?: boolean;
}

export const BlogCards = ({ resent }: BlogCardsProps) => {
  const allBlogData = useFetchData(`${getHostForRest()}/index.php?rest_route=/wp/v2/techblog&_embed`);
  const finalBlogData = resent ? allBlogData.slice(0, 3) : [...allBlogData];

  return (
    <>
      {finalBlogData.length ? (
        <>
          {finalBlogData.map((blog: any) => {
            const { id, title, acf, _embedded } = blog;
            let categories: string[] = [];

            _embedded['wp:term'][0].forEach((term: any) => {
              categories.push(term.name);
            });

            return <BlogCard key={id} thumb={acf.thumbnail} title={title.rendered} categories={categories} excerpt={acf.txtarea} href={acf.url} />;
          })}
        </>
      ) : (
        <div>
          <LoadingAnimation color="#4f46e5" />
        </div>
      )}
    </>
  );
};
