import { PageTemplate as Layout } from '../PageTemplate';
import { FormStateProvider } from '../../../providers/FormStateProvider';
import { useContext } from 'react';
import { FormStateContext } from '../../../providers/FormStateProvider';
import { Container } from '../../components/Container/Container';
import { Form } from './sections/Form';
import { Confirm } from './sections/Confirm';

const PageContent = () => {
  const [isSubmited] = useContext(FormStateContext);
  return !isSubmited ? <Form /> : <Confirm />;
};

export const Contact = () => {
  return (
    <Layout>
      <FormStateProvider>
        <Container as="section" color="secondary">
          <PageContent />
        </Container>
      </FormStateProvider>
    </Layout>
  );
};
