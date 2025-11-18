export function limitText(txt: string, limitNum: number = 30, endStr: string = '…'): string {
  if (txt.length > limitNum) {
    return txt.split('').slice(0, limitNum).join('') + endStr;
  }

  return txt;
}
