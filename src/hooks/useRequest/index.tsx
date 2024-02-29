import { useMemo } from 'react';
import { useForceUpdate } from '../useForceUpdate';
import { useLatest } from '../useLatest';
import { Fetch } from './states';
import { RequestOptions } from './types';

export const useRequest = (fn: any, options?: RequestOptions) => {
  const fnRef = useLatest(fn);
  const forceUpdate = useForceUpdate();
  const fetchInstance = useMemo(
    () =>
      new Fetch({
        serviceRef: fnRef,
        forceUpdate,
        ...(options || {}),
      }),
    [],
  );
  return {
    run: fetchInstance.runAsync.bind(fetchInstance),
    loading: fetchInstance.state.loading,
    data: fetchInstance.state.data,
  };
};
