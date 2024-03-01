import { PollingPluginOption } from './plugins/usePollingPlugin/types';
import { Fetch } from './states';

export type FetchState = {
  loading: boolean;
  params: any;
  data: any;
  error: any;
};

export type RequestOptions = {
  auto?: boolean;
  params?: any;
} & PollingPluginOption;

export type RequestImplementOptions = RequestOptions & {
  plugins: PluginHook[];
};

export type FetchInitOptions = RequestOptions & {
  serviceRef: { current: RequestFn };
  forceUpdate: () => any;
};

export type PluginReturn = {
  onBefore?: () => any;
  onRequest?: () => any;
  onSuccess?: () => any;
  onError?: () => any;
  onFinally?: () => any;
  onCancel?: () => any;
};

export type PluginHook = (
  fetch: Fetch,
  options?: RequestOptions,
) => PluginReturn;

export type LifeCycles = keyof PluginReturn;

export type RequestFn = (p?: any) => Promise<any>;
