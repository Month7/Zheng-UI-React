import { QueryData } from '../adapter/antd-preset/types';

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
  /**
   * @param recordText
   * @param recordData
   * @param context
   * @param rowProps
   * @returns 是否阻止 actionCallback
   */
  beforeActionCallBack: (
    /** 当前行的值 */
    recordText: any,
    /** 当前行的数据 */
    recordData: any,
    /** 全局上下文 */
    context: ReportContext,
    /** 自定义 rowProps */
    rowProps: Record<string, any>,
  ) => boolean | void;
  /** query 变化回调函数 */
  onQueryValuesChange: (v: QueryData) => void;
}>;
