import { useRef } from 'react';

export const useLatest = <T extends any>(value: T): { current: T } => {
  const ref = useRef(value);
  ref.current = value;
  return ref;
};
