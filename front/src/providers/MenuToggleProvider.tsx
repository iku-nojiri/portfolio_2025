import { createContext, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

type MenuContextType = [boolean, Dispatch<SetStateAction<boolean>>];

export const MenuContext = createContext<MenuContextType>([false, () => {}]);

export const MenuToggleProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return <MenuContext.Provider value={[isOpen, setIsOpen]}>{children}</MenuContext.Provider>;
};
