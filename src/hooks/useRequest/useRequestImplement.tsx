import { useMemo } from 'react';
import { useForceUpdate } from '../useForceUpdate';
import { useLatest } from '../useLatest';
import { Fetch } from './states';
import { RequestImplementOptions } from './types';

export const useRequestImplement = (
  fn: any,
  options?: RequestImplementOptions,
) => {
  const { plugins = [] } = options || {};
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
  // run all plugin hooks
  fetchInstance.plugins = plugins.map((pluginHook) =>
    pluginHook(fetchInstance, options),
  );
  return {
    run: fetchInstance.runAsync.bind(fetchInstance),
    loading: fetchInstance.state.loading,
    data: fetchInstance.state.data,
    cancel: fetchInstance.cancel.bind(fetchInstance),
    error: fetchInstance.state.error,
  };
};
