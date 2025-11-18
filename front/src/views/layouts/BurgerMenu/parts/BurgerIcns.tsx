import { ModeSwitchBtn } from '../../../features/ModeSwitchBtn/ModeSwitch';
import { GithubLink } from '../../../components/Link/GithubLink';

export const BurgerIcns = () => {
  return (
    <div className="flex items-center px-2.5">
      <ModeSwitchBtn />
      <GithubLink />
    </div>
  );
};
