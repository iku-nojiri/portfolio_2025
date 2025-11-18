import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { WorkCards } from '../../../features/WorksCard/WorkCards';
import { EnTxt } from '../../../components/Txt/EnTxt';
import { HasIconLink } from '../../../components/Link/HasIconLink';

export const FeaturedWorks = () => {
  return (
    <Container as="section" color="secondary" id="anc_contents-start">
      <Heading jpTxt="制作実績" enTxt="Featured Works" />
      <div className="relative grid gap-x-[4%] gap-y-12 mb-12 md:grid-cols-2">
        <WorkCards resent={true} />
      </div>
      <div className="text-right">
        <EnTxt base={{ weight: 'bold' }}>
          <HasIconLink as="Link" href="/works">
            View All
          </HasIconLink>
        </EnTxt>
      </div>
    </Container>
  );
};
