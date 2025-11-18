import { useFetchData } from '../../../hooks/useFetchData';
import { WorkCard } from './WorkCard';
import { getHostForRest } from '../../../functions/getHostForRest';
import { BeatLoader as LoadingAnimation } from 'react-spinners';

interface WorkCardsProps {
  resent?: boolean;
  past?: boolean;
}

export const WorkCards = ({ resent, past }: WorkCardsProps) => {
  const allWorkData = useFetchData(`${getHostForRest()}/index.php?rest_route=/wp/v2/works&_embed`);
  const finalWorksData = resent ? allWorkData.slice(0, 2) : past ? allWorkData.slice(2) : [...allWorkData];

  return (
    <>
      {finalWorksData.length ? (
        <>
          {finalWorksData.map((blog: any) => {
            const { id, title, acf, slug } = blog;

            return <WorkCard key={id} thumb={acf.img} thumbForRetina={acf.imgForRetina} title={title.rendered} href={slug} />;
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
