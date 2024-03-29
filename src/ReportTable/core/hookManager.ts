import { useCallback, useMemo, useRef } from 'react';
import { LifeCycles } from '../core/types';

type LifeCycleEnum = keyof LifeCycles;
type Plugins = Record<LifeCycleEnum, any[]>;
type CallbackFn = (p?: any) => void;

/** 生命周期管理器 */
export const useHookManager = () => {
  // 生命周期回调
  const plugins = useRef<Plugins>({} as Plugins);
  /** 触发额外注册的 plugin */
  const triggerPlugin = useCallback((name: LifeCycleEnum, ...rest: any) => {
    const hooks = plugins.current[name];
    hooks?.forEach((fn: any) => {
      fn(...rest);
    });
  }, []);
  /** 注册内部 hook 回调，注意，通过这种方式注册的回调没有返回值 */
  const registerPlugin = useCallback(
    (name: LifeCycleEnum, callback?: CallbackFn) => {
      if (!callback) {
        return;
      }
      const hooks = plugins.current[name] || [];
      hooks.push(callback);
      plugins.current = {
        ...plugins.current,
        [name]: hooks,
      };
    },
    [],
  );
  const unRegisterPlugin = useCallback(
    (name: LifeCycleEnum, callback?: CallbackFn) => {
      if (!callback) {
        return;
      }
      const hooks = plugins.current[name] || [];
      const index = hooks.findIndex((_) => _ === callback);
      if (index !== -1) {
        hooks.splice(index, 1);
      }
      plugins.current = {
        ...plugins.current,
        [name]: hooks,
      };
    },
    [],
  );
  const pluginManager = useMemo(
    () => ({
      triggerPlugin,
      registerPlugin,
      unRegisterPlugin,
    }),
    [triggerPlugin, registerPlugin, unRegisterPlugin],
  );
  return [pluginManager] as const;
};

export type HookManager = ReturnType<typeof useHookManager>[0];
