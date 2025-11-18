import { useEffect } from 'react';
import { useLoading } from '../../hooks/useLoading';
import { Loading } from '../features/Loading/Loading';
import { BurgerMenu } from '../layouts/BurgerMenu/BurgerMenu';
import { Header } from '../layouts/Header/Header';
import { Main } from '../layouts/Main/Main';
import { Footer } from '../layouts/Footer/Footer';
import { PageTransition } from '../features/PageTransition/PageTransition';
import type { ReactNode } from 'react';

interface TempProps {
  children: ReactNode;
  className?: string;
}

export const PageTemplate = ({ children, className }: TempProps) => {
  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const isLoading = useLoading();

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <BurgerMenu />
          <Header />
          <PageTransition>
            <Main className={className}>{children}</Main>
          </PageTransition>
          <Footer />
        </>
      )}
    </>
  );
};
