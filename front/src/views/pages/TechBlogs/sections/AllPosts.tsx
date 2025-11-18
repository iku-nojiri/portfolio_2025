import { Container } from '../../../components/Container/Container';
import { BlogCards } from '../../../features/BlogCard/BlogCards';

export const AllPosts = () => {
  return (
    <Container as="section" color="secondary">
      <div className="grid gap-x-[4%] gap-y-14 mb-12 md:grid-cols-3">
        <BlogCards />
      </div>
    </Container>
  );
};
