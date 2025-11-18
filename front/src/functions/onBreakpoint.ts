export function onBreakpoint(query: string, callback: () => void): void {
  const mediaQuery = matchMedia(query);

  mediaQuery.matches && callback();

  mediaQuery.addEventListener('change', callback);
}
