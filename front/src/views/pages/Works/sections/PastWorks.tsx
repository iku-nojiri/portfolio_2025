import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { WorkCards } from '../../../features/WorksCard/WorkCards';

export const PasttWorks = () => {
  return (
    <Container as="section" color="secondary">
      <Heading jpTxt="過去の制作物" enTxt="Past Works" />
      <div className="grid gap-x-[4%] gap-y-14 md:grid-cols-2">
        <WorkCards past={true} />
      </div>
    </Container>
  );
};
