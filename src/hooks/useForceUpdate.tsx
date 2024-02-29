import { useState } from 'react';

export const useForceUpdate = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, set] = useState(1);
  return () => {
    set((old) => old + 1);
  };
};
