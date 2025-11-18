import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { Tag } from '../../../components/Tag/Tag';

export const SkillSet = () => {
  type SkillCategory = 'languages' | 'others';
  type Skills = {
    [key in SkillCategory]: string[];
  };

  const skills: Skills = {
    languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Pug', 'SCSS', 'Stylus', 'Tailwind CSS', 'React', 'jQuery', 'PHP'],
    others: ['Git', 'Node.js', 'Webpack', 'Gulp.js', 'Docker'],
  };

  return (
    <Container as="section" color="secondary">
      <Heading jpTxt="スキルセット" enTxt="Skill Set" />
      <div className="space-y-7">
        {Object.keys(skills).map((skillCategory) => {
          return (
            <ul key={skillCategory} className="flex flex-wrap gap-2">
              {skills[skillCategory as SkillCategory].map((items) => {
                return (
                  <Tag key={items} as="li" family="en" size="base" className="px-7 py-2">
                    {items}
                  </Tag>
                );
              })}
            </ul>
          );
        })}
      </div>
    </Container>
  );
};
