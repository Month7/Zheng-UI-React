import { useEffect, useRef } from 'react';
import { PluginHook } from '../../types';

export const usePollingPlugin: PluginHook = (fetchInstance, options) => {
  const { pollingInterval } = options || {};
  const timer = useRef<NodeJS.Timer>();
  useEffect(() => {
    return () => {
      if (timer) {
        clearTimeout(timer.current);
      }
    };
  }, []);
  return {
    onFinally() {
      if (pollingInterval && pollingInterval > 0) {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          fetchInstance.refreshAsync();
        }, pollingInterval);
      }
    },
    onCancel() {
      if (timer) {
        clearTimeout(timer.current);
      }
    },
  };
};
