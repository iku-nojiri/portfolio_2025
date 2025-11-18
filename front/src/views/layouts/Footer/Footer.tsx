import { FooterInner } from './parts/FooterInner';
import { FooterGridArea } from './parts/FooterGridArea';
import { FooterLogo } from './parts/FooterLogo';
import { FooterNav } from './parts/FooterNav';
import { FooterBtm } from './parts/FooterBtm';

export const Footer = () => {
  return (
    <footer className="px-8">
      <FooterInner>
        <FooterGridArea>
          <FooterLogo />
          <FooterNav />
        </FooterGridArea>
        <FooterBtm />
      </FooterInner>
    </footer>
  );
};
