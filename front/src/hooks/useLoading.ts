import { useState, useEffect } from 'react';
import { LOADING_DURATION } from '../constants/loadingDuration';

export function useLoading() {
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    return !sessionStorage.getItem('hasVisited');
  });

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem('hasVisited', 'true');
    }, LOADING_DURATION);

    return () => clearTimeout(timer);
  }, [isLoading]);

  return isLoading;
}
