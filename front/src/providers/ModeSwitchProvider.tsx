import { createContext, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

type ModeContextType = [boolean, Dispatch<SetStateAction<boolean>>];

export const ModeContext = createContext<ModeContextType>([false, () => {}]);

export const ModeSwitchProvider = ({ children }: { children: ReactNode }) => {
  const [checked, isChecked] = useState<boolean>(false);
  return <ModeContext.Provider value={[checked, isChecked]}>{children}</ModeContext.Provider>;
};
