import { PageTemplate as Layout } from '../PageTemplate';
import { Subvisual } from '../../features/Subvisual/Subvisual';
import { JpTxt } from '../../components/Txt/JpTxt';
import { Btn } from '../../components/Btn/Btn';

export const NotFound = () => {
  return (
    <Layout>
      <Subvisual
        heading="Error 404"
        leadArea={
          <>
            <JpTxt base={{ className: 'mt-[25px]' }}>お探しのページが見つかりません。</JpTxt>{' '}
            <Btn base={{ as: 'Link', family: 'en', className: 'mt-[30px] md:mt-[35px]' }} link={{ href: '/' }}>
              Back to Home
            </Btn>
          </>
        }
      ></Subvisual>
    </Layout>
  );
};
