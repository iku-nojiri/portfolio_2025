import { useSinglePost } from '../../../hooks/useSinglePost';
import { getHostForRest } from '../../../functions/getHostForRest';
import { formatDate } from '../../../functions/formatDate';
import { PageTemplate as Layout } from '../PageTemplate';
import { JpTxt } from '../../components/Txt/JpTxt';
import { EnTxt } from '../../components/Txt/EnTxt';
import { Container } from '../../components/Container/Container';
import { Btn } from '../../components/Btn/Btn';
import { Banner } from '../../features/Banner/Banner';
import { BeatLoader as LoadingAnimation } from 'react-spinners';

export const SingleNews = () => {
  const thePost = useSinglePost(`${getHostForRest()}/index.php?rest_route=/wp/v2/news&_embed`);

  return (
    <>
      {thePost.length ? (
        <>
          <Layout>
            <div className="flex flex-col justify-center items-center px-6 h-[450px] md:px-8">
              <JpTxt base={{ as: 'h1', weight: 'bold', align: 'center', className: 'text-[35px]' }}>{thePost[0]?.title.rendered}</JpTxt>
              <EnTxt base={{ as: 'time', weight: 'bold', size: 'small', color: 'secondary', align: 'center', className: 'mt-[2em]' }}>{formatDate(thePost[0]?.date)}</EnTxt>
            </div>
            <Container as="div" color="secondary" narrow={true}>
              <JpTxt base={{ leading: 'relaxed' }}>{thePost[0]?.acf.txtarea}</JpTxt>
              <div className="mt-10 text-center md:text-right">
                <Btn base={{ as: 'Link', family: 'en' }} link={{ href: '/news' }}>
                  View All News
                </Btn>
              </div>
            </Container>
            <Banner />
          </Layout>
        </>
      ) : (
        <LoadingAnimation className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" color="#4f46e5" />
      )}
    </>
  );
};
