import { createContext, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

type FormStateType = [boolean, Dispatch<SetStateAction<boolean>>];

export const FormStateContext = createContext<FormStateType>([false, () => {}]);

export const FormStateProvider = ({ children }: { children: ReactNode }) => {
  const [isSubmited, setIsSubmited] = useState<boolean>(false);
  return <FormStateContext.Provider value={[isSubmited, setIsSubmited]}>{children}</FormStateContext.Provider>;
};
