import { ModeSwitchBtn } from '../../../features/ModeSwitchBtn/ModeSwitch';
import { GithubLink } from '../../../components/Link/GithubLink';

export const HeaderIcns = () => {
  return (
    <div className="hidden items-center gap-1 lg:flex">
      <ModeSwitchBtn />
      <GithubLink />
    </div>
  );
};
