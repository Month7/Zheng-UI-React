/** 组件全局共享上下文 */
export type ReportContext = Record<string, any>;

/** 生命周期 */
export type LifeCycles = Partial<{
  /** 初始化完成 */
  onInit: () => any;
  /** 发起 data 请求前
   * @returns boolean 是否阻止请求
   */
  beforeRequest: () => boolean | void;
  beforeActionCallBack: (
    row: any,
    rowInfo: any,
    context: ReportContext,
  ) => boolean;
}>;
