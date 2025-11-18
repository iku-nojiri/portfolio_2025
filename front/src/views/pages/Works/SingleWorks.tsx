import { useSinglePost } from '../../../hooks/useSinglePost';
import { getHostForRest } from '../../../functions/getHostForRest';
import { PageTemplate as Layout } from '../PageTemplate';
import { Container } from '../../components/Container/Container';
import { JpTxt } from '../../components/Txt/JpTxt';
import { EnTxt } from '../../components/Txt/EnTxt';
import { Tag } from '../../components/Tag/Tag';
import { Btn } from '../../components/Btn/Btn';
import { Banner } from '../../features/Banner/Banner';
import { BeatLoader as LoadingAnimation } from 'react-spinners';

export const SingleWorks = () => {
  const thePost = useSinglePost(`${getHostForRest()}/index.php?rest_route=/wp/v2/works&_embed`);
  let worksType: string[] = [];
  let techstacks: string[] = [];

  if (thePost.length) {
    thePost[0]?._embedded['wp:term'][0].forEach((term: any) => {
      worksType.push(term.name);
    });

    thePost[0]?._embedded['wp:term'][1].forEach((term: any) => {
      techstacks.push(term.name);
    });
  }

  return (
    <>
      {thePost.length ? (
        <>
          <Layout>
            <Container as="div" color="secondary" narrow={true}>
              <JpTxt base={{ as: 'h1', size: 'xlarge', weight: 'bold' }}>{thePost[0]?.title.rendered}</JpTxt>
              <EnTxt base={{ as: 'p', weight: 'bold', size: 'small', color: 'secondary', className: 'mt-2' }}>{thePost[0]?.acf.enTitle}</EnTxt>
              <img className="inline-block mt-9 aspect-[3/2]" src={thePost[0]?.acf.img} srcSet={`${thePost[0]?.acf.imgForRetina} 2x`} alt={thePost[0]?.title} />
              <EnTxt base={{ as: 'time', weight: 'bold', size: 'small', color: 'secondary', className: 'block mt-8' }}>
                {worksType.some((type) => type === 'Development') ? 'Launch on' : 'Maintenance started on'} {thePost[0]?.acf.involvementStartDate} | {worksType.map((type) => type).join(' & ')}
              </EnTxt>
              <JpTxt base={{ as: 'div', leading: 'relaxed', className: 'mt-2.5' }}>
                <p
                  dangerouslySetInnerHTML={{
                    __html: thePost[0]?.acf.txtarea || '',
                  }}
                />
              </JpTxt>

              <ul className="flex flex-wrap gap-3 mt-6">
                {techstacks.map((techstack) => {
                  return (
                    <Tag key={techstack} as="li" family="en" size="small" className="px-3 py-1">
                      {techstack}
                    </Tag>
                  );
                })}
              </ul>
              {/* <div className="mt-10 text-right">
                <Btn base={{ as: 'a', family: 'en' }} link={{ href: thePost[0]?.acf.url, hasIcn: true, target: '_blank' }}>
                  View Site
                </Btn>
              </div> */}
              <div className="mt-10 flex items-center justify-end gap-x-6">
                <Btn base={{ as: 'a', family: 'en', appearance: 'bordered' }} link={{ href: '/works' }}>
                  Back To Works
                </Btn>
                <Btn base={{ as: 'a', family: 'en' }} link={{ href: thePost[0]?.acf.url, hasIcn: true, target: '_blank' }}>
                  View the Site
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
