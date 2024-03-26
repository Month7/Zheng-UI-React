import { useEffect, useMemo } from 'react';
import { useLatest } from '../useLatest';
import { debounce } from './debounce';
import { DebounceOptions } from './types';

export const useDebounceFn = (
  fn: (p?: any) => any,
  delay: number,
  options?: DebounceOptions,
) => {
  const fnRef = useLatest(fn);
  const run = useMemo(() => {
    return debounce(
      (...args) => {
        fnRef.current(...args);
      },
      delay,
      options,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    return () => {
      run.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { run, cancel: run.cancel };
};
