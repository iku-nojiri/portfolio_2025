import { PageTemplate as Layout } from '../PageTemplate';
import { Subvisual } from '../../features/Subvisual/Subvisual';
import { Container } from '../../components/Container/Container';
import { NewsSnippetsContainer } from '../../features/NewsSnippet/NewsSnippetsContainer';
import { NewsSnippets } from '../../features/NewsSnippet/NewsSnippets';
import { Banner } from '../../features/Banner/Banner';

export const News = () => {
  return (
    <Layout>
      <Subvisual heading="News" />
      <Container as="section" color="secondary">
        <NewsSnippetsContainer>
          <NewsSnippets />
        </NewsSnippetsContainer>
      </Container>
      <Banner />
    </Layout>
  );
};
