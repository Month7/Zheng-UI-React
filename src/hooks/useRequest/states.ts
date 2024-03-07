/* eslint-disable guard-for-in */
import {
  FetchInitOptions,
  FetchState,
  LifeCycles,
  PluginReturn,
  RequestFn,
} from './types';

export class Fetch {
  /** 请求计数器 */
  private count: number = 0;
  public plugins: PluginReturn[] = [];
  public state: FetchState = {
    loading: false,
    params: undefined,
    data: undefined,
    error: undefined,
  };
  /** 请求方法 */
  serviceRef: {
    current: RequestFn;
  };
  forceUpdate: () => void;

  constructor(options: FetchInitOptions) {
    const { serviceRef, forceUpdate, auto } = options;
    this.serviceRef = serviceRef;
    this.forceUpdate = forceUpdate;
    if (auto) {
      this.state = {
        loading: true,
        params: undefined,
        data: undefined,
        error: undefined,
      };
      this.runAsync();
    }
  }
  /** 根据生命周期执行插件方法 */
  private runPluginHandler(event: LifeCycles) {
    for (const plugin of this.plugins) {
      const fn = plugin[event];
      fn?.();
    }
  }

  setState(newState: Partial<FetchState>) {
    this.state = {
      ...this.state,
      ...newState,
    };
    // todo 这里判断两次 state 是不是一致
    this.forceUpdate();
  }
  /** 调用请求方法 */
  async runAsync(...params: any) {
    // todo 在轮询中时手动调用 run 的问题
    this.count += 1;
    this.runPluginHandler('onBefore');
    this.setState({
      loading: true,
      params,
    });
    const currentCount = this.count;
    const fn = this.serviceRef.current;
    try {
      const resp = await fn(...this.state.params);
      if (currentCount !== this.count) {
        // 进行过 cancel 操作
        return new Promise(() => {});
      }
      this.setState({
        data: resp,
        loading: false,
      });
      this.runPluginHandler('onSuccess');
      return resp;
    } catch (error) {
      this.runPluginHandler('onError');
      this.setState({
        loading: false,
        error,
      });
      // throw error;
    } finally {
      if (this.count === currentCount) {
        this.runPluginHandler('onFinally');
      }
    }
  }
  /** 使用上一次的 params 重新调用 runAsync */
  async refreshAsync() {
    return this.runAsync();
  }

  cancel() {
    this.runPluginHandler('onCancel');
    // 计数器 +1 终止轮询
    this.count += 1;
  }
}
