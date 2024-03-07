import { useDemoPlugin } from './plugins/demo';
import { usePollingPlugin } from './plugins/usePollingPlugin';
import { RequestFn, RequestOptions } from './types';
import { useRequestImplement } from './useRequestImplement';

export const useRequest = (fn: RequestFn, options?: RequestOptions) => {
  return useRequestImplement(fn, {
    ...options,
    plugins: [usePollingPlugin, useDemoPlugin],
  });
};
