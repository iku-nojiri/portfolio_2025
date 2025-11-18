import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function useScrollEffect() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      useClassNames: true,
    });
  }, []);

  return AOS;
}
