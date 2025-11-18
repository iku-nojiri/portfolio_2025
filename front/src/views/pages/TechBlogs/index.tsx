import { PageTemplate as Layout } from '../PageTemplate';
import { Subvisual } from '../../features/Subvisual/Subvisual';
import { AllPosts } from './sections/AllPosts';
import { Banner } from '../../features/Banner/Banner';

export const TechBlogs = () => {
  return (
    <Layout>
      <Subvisual heading="Tech Blogs" />
      <AllPosts />
      <Banner />
    </Layout>
  );
};
