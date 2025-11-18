import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { NewsSnippetsContainer } from '../../../features/NewsSnippet/NewsSnippetsContainer';
import { NewsSnippets } from '../../../features/NewsSnippet/NewsSnippets';
import { EnTxt } from '../../../components/Txt/EnTxt';
import { HasIconLink } from '../../../components/Link/HasIconLink';

export const WhatsNew = () => {
  return (
    <Container as="section" color="secondary">
      <Heading jpTxt="お知らせ" enTxt="What's New" />
      <NewsSnippetsContainer>
        <NewsSnippets />
      </NewsSnippetsContainer>
      <div className="mt-12 text-right">
        <EnTxt base={{ weight: 'bold' }}>
          <HasIconLink as="Link" href="/news">
            View All
          </HasIconLink>
        </EnTxt>
      </div>
    </Container>
  );
};
