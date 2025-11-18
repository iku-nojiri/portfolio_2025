import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { WorkCards } from '../../../features/WorksCard/WorkCards';

export const RecentWorks = () => {
  return (
    <Container as="section" color="secondary">
      <Heading jpTxt="最新の制作物" enTxt="Recent Works" />
      <div className="grid gap-x-[4%] gap-y-14 md:grid-cols-2">
        <WorkCards resent={true} />
      </div>
    </Container>
  );
};
