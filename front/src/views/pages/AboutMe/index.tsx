import { PageTemplate as Layout } from '../PageTemplate';
import { Subvisual } from '../../features/Subvisual/Subvisual';
import { SkillSet } from './sections/SkillSet';
import { Career } from './sections/Career';

export const AboutMe = () => {
  return (
    <Layout>
      <Subvisual heading="About Me" />
      <SkillSet />
      <Career />
    </Layout>
  );
};
