import { PuffLoader as SendingAnimation } from 'react-spinners';

export const Sending = () => {
  return (
    <>
      <div className="sending-animation">
        <SendingAnimation className="inline-block!" color="#4f46e5" />
      </div>

      <style>{`
        @keyframes Sending {
          0% {opacity: 0;}
          20% {opacity: 1;}
          70% {opacity: 1;}
          100% {opacity: 0;}
        }
        .sending-animation {
          animation: Sending 3s ease-in-out;
        }
      `}</style>
    </>
  );
};
