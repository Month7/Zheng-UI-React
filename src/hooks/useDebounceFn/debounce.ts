/* eslint-disable @typescript-eslint/no-unused-vars */
import { DebounceOptions } from './types';

export const debounce = (
  fn: (p?: any) => any,
  delay: number,
  options?: DebounceOptions,
) => {
  const { leading, trailing = true } = options || {};
  let timer: any = null;
  let leadingRun = false;
  function run(this: any, ...args: any[]) {
    if (leading && !leadingRun) {
      fn.call(this, ...args);
      leadingRun = true;
      return;
    }
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    timer = setTimeout(() => {
      if (trailing) {
        fn.call(this, ...args);
      }
      leadingRun = false;
    }, delay);
  }
  run.cancel = () => {
    if (timer) {
      clearTimeout(timer);
      leadingRun = false;
      timer = null;
    }
  };
  return run;
};
