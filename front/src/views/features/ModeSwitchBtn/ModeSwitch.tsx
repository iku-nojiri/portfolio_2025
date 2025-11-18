import { useEffect, useContext } from 'react';
import { ModeContext } from '../../../providers/ModeSwitchProvider';
import { MdLightMode as LightModeIcn } from 'react-icons/md';
import { IoMoonSharp as DarkModeIcn } from 'react-icons/io5';

export const ModeSwitchBtn = () => {
  const [checked, isChecked] = useContext(ModeContext);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', checked);
  }, [checked]);

  return (
    <button
      aria-label={checked ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
      className="grid place-content-center w-[40px] aspect-square rounded-3xl hover:bg-[var(--bg-light-hover-gray)] dark:hover:bg-slate-800 active:scale-95 duration-150"
      onClick={() => {
        isChecked((prev) => !prev);
      }}
    >
      {checked ? <DarkModeIcn className="text-[22px] text-[var(--color-dark-primary)]" aria-hidden={true} /> : <LightModeIcn className="text-[25px] text-[var(--color-light-primary)]" aria-hidden={true} />}
    </button>
  );
};
