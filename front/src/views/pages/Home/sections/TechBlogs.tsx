import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { BlogCards } from '../../../features/BlogCard/BlogCards';
import { EnTxt } from '../../../components/Txt/EnTxt';
import { HasIconLink } from '../../../components/Link/HasIconLink';

export const TechBlogs = () => {
  return (
    <Container as="section">
      <Heading
        jpTxt="技術ブログ"
        enTxt={
          <>
            Recent <br className="min-xs:hidden" />
            Tech Blogs
          </>
        }
      />
      <div className="grid gap-x-[4%] gap-y-14 mb-12 md:grid-cols-3">
        <BlogCards resent={true} />
      </div>
      <div className="text-right">
        <EnTxt base={{ weight: 'bold' }}>
          <HasIconLink as="Link" href="/tech-blogs">
            View All
          </HasIconLink>
        </EnTxt>
      </div>
    </Container>
  );
};
