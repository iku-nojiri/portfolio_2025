import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from 'emailjs-com';
import { FormStateContext } from '../../../../providers/FormStateProvider';
import { Heading } from '../../../features/Heading/Heading';
import { Input } from '../../../components/Input/Input';
import { Btn } from '../../../components/Btn/Btn';
import { JpTxt } from '../../../components/Txt/JpTxt';

export const Form = () => {
  interface FormProps {
    name: string;
    company: string;
    email: string;
    tel: string;
    message: string;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormProps>();

  const [, setIsSubmited] = useContext(FormStateContext);

  const onSubmit = async (data: any) => {
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, data, import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      console.log('Email successfully sent!');

      setIsSubmited(true);
      reset();
    } catch (error) {
      console.error('Email send error:', error);
    }
  };

  const errorBase = {
    size: 'small',
    weight: 'medium',
    leading: 'normal',
    className: 'text-red-600 mt-2 dark:text-red-400',
  } as const;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-12">
        <Heading jpTxt="お問い合わせはこちら" enTxt="Contact Form" />
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          <div className="sm:col-span-6">
            <Input label="Name （お名前）" id="name" type="text" {...register('name', { required: '*Name is required（名前は必須です）' })} />
            {errors.name && <JpTxt base={errorBase}>{errors.name.message}</JpTxt>}
          </div>

          <div className="sm:col-span-6">
            <Input label="Company（会社名）" id="company" type="text" {...register('company', { required: '*Company name is required（会社名は必須です）' })} />
            {errors.company && <JpTxt base={errorBase}>{errors.company.message}</JpTxt>}
          </div>

          <div className="sm:col-span-6">
            <Input label="Email（メールアドレス）" id="email" type="email" {...register('email', { required: '*Email address is required（メールアドレスは必須です）' })} />
            {errors.email && <JpTxt base={errorBase}>{errors.email.message}</JpTxt>}
          </div>

          <div className="sm:col-span-6">
            <Input label="Tel（電話番号）" id="tel" type="tel" {...register('tel', { required: '*Phone number is required（電話番号は必須です）' })} />
            {errors.tel && <JpTxt base={errorBase}>{errors.tel.message}</JpTxt>}
          </div>

          <div className="sm:col-span-6">
            <Input label="Message（お問い合わせ内容）" id="message" type="textarea" rows={6} {...register('message', { required: '*Message is required（お問い合わせ内容は必須です）' })} />
            {errors.message && <JpTxt base={errorBase}>{errors.message.message}</JpTxt>}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-x-6">
        <JpTxt
          base={{
            as: 'button',
            weight: 'bold',
            size: 'small',
            type: 'reset',
            className: 'cursor-pointer hover:opacity-60',
          }}
        >
          Reset
        </JpTxt>
        <Btn base={{ as: 'button', family: 'jp', type: 'submit' }}>Submit</Btn>
      </div>
    </form>
  );
};
