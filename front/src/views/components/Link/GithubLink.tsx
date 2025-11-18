import { FaGithub as GithubIcn } from 'react-icons/fa';

export const GithubLink = () => {
  return (
    <a href="#" target="_blank" className="grid place-content-center w-[40px] aspect-square rounded-3xl hover:bg-[var(--bg-light-hover-gray)] dark:hover:bg-slate-800 active:scale-95 duration-150">
      <GithubIcn className="text-[22px] text-[var(--color-light-primary)] dark:text-[var(--color-dark-primary)] hover:bg-gray-200 dark:hover:bg-slate-800" aria-hidden={true} />
    </a>
  );
};
