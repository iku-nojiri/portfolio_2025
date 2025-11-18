import { EnTxt } from '../../components/Txt/EnTxt';
import { Btn } from '../../components/Btn/Btn';
import { AUTHOR_NAME_EN } from '../../../env';

export const Mainvisual = () => {
  return (
    <section className="flex flex-col justify-center items-center px-6 h-[85vh] md:px-8">
      <EnTxt base={{ as: 'h1', weight: 'bold', align: 'center', isHeading: true, className: 'text-[65px] leading-[100%] md:text-[79px]' }}>{AUTHOR_NAME_EN}</EnTxt>
      <EnTxt base={{ weight: 'bold', color: 'secondary', align: 'center', isHeading: true, className: 'mt-[10px] tracking-[.1em] text-[20px] leading-[140%] md:text-[24px]' }}>Portfolio as Web Engineer</EnTxt>
      <Btn base={{ as: 'a', family: 'en', className: 'mt-[22px] md:mt-[25px]' }} link={{ href: '#anc_contents-start' }}>
        Scroll to Content
      </Btn>
    </section>
  );
};
