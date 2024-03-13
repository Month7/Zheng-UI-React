/** 生命周期 */
export type LifeCycles = Partial<{
  /** 初始化完成 */
  onInit: () => any;
  /** 发起 data 请求前
   * @returns boolean 是否阻止请求
   */
  beforeRequest: () => boolean | void;
}>;
