import { FetchInitOptions, FetchState } from './types';

export class Fetch {
  /** 请求计数器 */
  private count: number = 0;
  /** 请求参数 */
  private reqParams: any;
  public state: FetchState = {
    loading: false,
    params: undefined,
    data: undefined,
    error: undefined,
  };
  /** 请求方法 */
  serviceRef: {
    current: (p?: any) => Promise<any>;
  };
  forceUpdate: () => any;

  constructor(options: FetchInitOptions) {
    const { serviceRef, forceUpdate, params, auto } = options;
    this.serviceRef = serviceRef;
    this.forceUpdate = forceUpdate;
    this.reqParams = params;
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

  setState(newState: Partial<FetchState>) {
    this.state = {
      ...this.state,
      ...newState,
    };
    // todo 这里判断两次 state 是不是一致
    this.forceUpdate();
  }

  async runAsync() {
    this.count += 1;
    // const currentCount = this.count;
    this.setState({
      loading: true,
    });
    const fn = this.serviceRef.current;
    const resp = await fn(this.reqParams);
    this.setState({
      data: resp,
      loading: false,
    });
    return resp;
  }
}
