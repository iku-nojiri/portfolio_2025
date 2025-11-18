import { PageTemplate as Layout } from '../PageTemplate';
import { Subvisual } from '../../features/Subvisual/Subvisual';
import { RecentWorks } from './sections/RecentWorks';
import { PasttWorks } from './sections/PastWorks';
import { Banner } from '../../features/Banner/Banner';

export const Works = () => {
  return (
    <Layout>
      <Subvisual heading="Works" />
      <RecentWorks />
      <PasttWorks />
      <Banner />
    </Layout>
  );
};
