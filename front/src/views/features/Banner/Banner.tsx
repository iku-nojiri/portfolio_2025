import { JpTxt } from '../../components/Txt/JpTxt';
import { Btn } from '../../components/Btn/Btn';

export const Banner = () => {
  return (
    <aside className="px-6 pt-9 pb-8 bg-indigo-100 dark:bg-indigo-950 md:px-8 md:py-5">
      <div className="flex flex-col justify-between items-center gap-4 mx-auto w-[100%] max-w-[1536px] md:w-[80%] md:flex-row md:gap-6">
        <JpTxt base={{ weight: 'bold', className: 'text-blue-950' }}>わたしについて、もっと知りたいですか?</JpTxt>
        <Btn base={{ as: 'Link', family: 'en' }} link={{ href: '/about-me', hasIcn: true }}>
          Yes, Tell me more
        </Btn>
      </div>
    </aside>
  );
};
