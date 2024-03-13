import { useEffect } from 'react';

export const useMounted = (cb: () => any) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(cb, []);
};
