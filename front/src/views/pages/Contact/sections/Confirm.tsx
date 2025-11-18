import { useState, useEffect } from 'react';
import { Sending } from './Sending';
import { Heading } from '../../../features/Heading/Heading';
import { JpTxt } from '../../../components/Txt/JpTxt';
import { EnTxt } from '../../../components/Txt/EnTxt';
import { Btn } from '../../../components/Btn/Btn';

export const Confirm = () => {
  const [isSending, setIsSending] = useState<boolean>(true);

  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' });

    setTimeout(() => {
      setIsSending(false);
    }, 3000);
  }, []);

  return (
    <>
      <div className="grid place-items-center min-h-[calc(100vh-297px)]">
        {isSending ? (
          <Sending />
        ) : (
          <div className="grid place-items-center min-h-[calc(100vh-297px)] has-appearing-animation">
            <div className="text-center">
              <Heading jpTxt="送信が完了しました" enTxt="Message sent" />
              <JpTxt base={{ className: 'mb-3' }}>
                お問い合わせ頂き有り難うございます。
                <br className="min-sm:hidden" />
                内容を確認次第ご連絡いたします。
              </JpTxt>
              <EnTxt base={{ className: 'mb-15' }}>
                Thank you for contacting us. <br className="min-sm:hidden" />
                We will review your message and get back to you shortly.
              </EnTxt>
              <Btn base={{ as: 'Link', family: 'en' }} link={{ href: '/' }}>
                Back to Home
              </Btn>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes is-appeared {
          0% {opacity: 0;}
          100% {opacity: 1;}
        }

        .has-appearing-animation {
          animation: is-appeared 260ms ease-in-out;
        }
      `}</style>
    </>
  );
};
