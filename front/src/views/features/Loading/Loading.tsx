import { DotLoader as LoadingAnimation } from 'react-spinners';
import { LOADING_DURATION } from '../../../constants/loadingDuration';

export const Loading = () => {
  return (
    <>
      <div className="fixed inset-0 grid place-items-center pointer-events-none bg-[var(--bg-light-secondary)] dark:bg-[var(--bg-dark-secondary)] loading-animation">
        <LoadingAnimation className="inline-block!" color="#4f46e5" />
      </div>

      <style>{`
        @keyframes fadeInOut {
          0% {opacity: 0;}
          20% {opacity: 1}
          70% {opacity: 1; scale: 1;}
          85% {opacity: 0; scale: 10;}
          100% {opacity: 0; scale: 10;}
        }
        .loading-animation {
          animation: fadeInOut ${LOADING_DURATION}ms ease-in-out;
        }
      `}</style>
    </>
  );
};
