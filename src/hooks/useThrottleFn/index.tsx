import { useMemo } from 'react';
import { useLatest } from '../useLatest';
import { ThrottleOptions } from './types';
import { throttle } from './util';

export const useThrottleFn = (
  fn: (p?: any) => any,
  delay: number,
  options?: ThrottleOptions,
) => {
  const fnRef = useLatest(fn);
  const run = useMemo(() => {
    return throttle(
      (...args) => {
        fnRef.current(...args);
      },
      delay,
      options,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {
    run,
    cancel: run.cancel,
  };
};
