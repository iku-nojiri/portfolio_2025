import { PageTemplate as Layout } from '../PageTemplate';
import { Mainvisual } from '../../features/Mainvisual/Mainvisual';
import { FeaturedWorks } from './sections/FeaturedWorks';
import { TechBlogs } from './sections/TechBlogs';
import { WhatsNew } from './sections/WhatsNew';
import { Banner } from '../../features/Banner/Banner';

export const Home = () => {
  return (
    <>
      <Layout>
        <Mainvisual />
        <FeaturedWorks />
        <TechBlogs />
        <WhatsNew />
        <Banner />
      </Layout>
    </>
  );
};
