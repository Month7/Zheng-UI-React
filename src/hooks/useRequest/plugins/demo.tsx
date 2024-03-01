import { PluginHook } from '../types';

export const useDemoPlugin: PluginHook = () => {
  return {
    onSuccess: () => {},
  };
};
