import { ThrottleOptions } from './types';

// 频繁调用 run，但只会每隔 1000ms 后执行一次相关函数。
export const throttle = (
  fn: (p?: any) => any,
  delay: number,
  options?: ThrottleOptions,
) => {
  const { leading, trailing = true } = options || {};
  let start = Date.now();
  let timer: ReturnType<typeof setTimeout> | null = null;
  function run(this: any, ...args: any[]) {
    const now = Date.now();
    if (now - start > delay) {
      if (leading) {
        fn.call(this, ...args);
      }
      start = now;
    }
    if (trailing) {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      timer = setTimeout(() => {
        fn.call(this, ...args);
      }, delay);
    }
  }
  run.cancel = () => {
    start = Date.now();
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };
  return run;
};
