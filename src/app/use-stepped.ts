/* Leva o tabuleiro até a posição pedida um lance de cada vez, para a frente ou para trás. */
import { useEffect, useState } from 'react';

/* voltar é mais rápido: só desfaz o que já foi visto */
const FORWARD = 450, BACK = 180;

export function useStepped(target: string[]) {
  const [shown, setShown] = useState(target);
  const key = target.join(' '), current = shown.join(' ');
  useEffect(() => {
    if (key === current) return;
    if (!shown.length && target.length > 1) return setShown(target);   // abrindo a tela
    const onTheWay = shown.every((move, i) => target[i] === move);
    const timer = setTimeout(() => setShown(onTheWay ? target.slice(0, shown.length + 1) : shown.slice(0, -1)), onTheWay ? FORWARD : BACK);
    return () => clearTimeout(timer);
  }, [key, current]);
  return shown;
}
