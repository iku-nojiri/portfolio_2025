import { getHostForRest } from '../../../functions/getHostForRest';
import { useFetchData } from '../../../hooks/useFetchData';
import { NewsSnippet } from './NewsSnippet';
import { BeatLoader as LoadingAnimation } from 'react-spinners';

export const NewsSnippets = () => {
  const newsData = useFetchData(`${getHostForRest()}/index.php?rest_route=/wp/v2/news&_embed`);

  return (
    <>
      {newsData.length ? (
        <>
          {newsData.map((news: any) => {
            const { id, date, title, acf, slug, _embedded } = news;
            let categories: string[] = [];

            _embedded['wp:term'][0].forEach((term: any) => {
              categories.push(term.name);
            });

            return <NewsSnippet key={id} date={date} title={title.rendered} excerpt={acf.txtarea.replace(/<br\s*\/?>/gi, '')} slug={slug} categories={categories} />;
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
