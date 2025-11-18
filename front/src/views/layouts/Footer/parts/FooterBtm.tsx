import { EnTxt } from '../../../components/Txt/EnTxt';
import { FaGithub as GithubIcn } from 'react-icons/fa';
import { AUTHOR_NAME_EN } from '../../../../env';

export const FooterBtm = () => {
  const copyright = `${new Date().getFullYear()} ${AUTHOR_NAME_EN}.`;

  return (
    <div className="flex justify-between">
      <EnTxt base={{ as: 'small', size: 'small' }}>&copy; {copyright}</EnTxt>
      <a href="#" target="_blank">
        <GithubIcn size={20} aria-hidden={true} />
      </a>
    </div>
  );
};
