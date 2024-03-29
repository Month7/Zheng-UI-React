import { TableColumnProps, TableProps } from 'antd';
import { ReactNode } from 'react';
import { HookManager } from 'zheng-ui-react/ReportTable/core/hookManager';
import { LifeCycles } from '../../core/types';

export type QueryItem = {
  defaultValue?: any | (() => any);
  field: string;
  label: React.ReactNode;
  props?: any;
  // todo 内置组件后续支持
  /** 表单控件，支持 antd 表单控件或满足 antd 自定义表单控件约定的控件 */
  component: ((value: any, onChange: any) => JSX.Element) | ReactNode;
};

/** 查询区组件设置 */
export type Queries = QueryItem[];

export type QueryData = Record<string, any>;

export type TableData = {
  list: any[];
  totalCount: number;
};
/** 列表操作区配置 */
export type TableAction = {
  /** 返回 null 不渲染 */
  name: string | ((recordText: any, recordData: any) => string | null);
  /**
   * @param recordText 当前行的值
   * @param recordData 当前行数据
   * @param rowProps 当前 action 自定义 props
   * @returns boolean 是否刷新列表
   */
  onClick: (
    recordText: any,
    recordData: any,
    rowProps: Record<string, any>,
  ) => Promise<boolean | void>;
  /** 自定义 action 组件 */
  component?: (props: {
    onClick: () => Promise<boolean | void>;
    children: ReactNode;
    [key: string]: any;
  }) => JSX.Element;
  /** 自定义 action props */
  rowProps?: Record<string, any>;
};

export interface GlobalAction {
  /** 自定义渲染 */
  component?: ((data: TableData) => React.ReactElement) | ReactNode;
  /** 位置，默认为 right */
  position?: 'left' | 'right';
  // todo 内置组件后续支持
  /** 内置组件类型 */
  type?: any;
  // todo 支持这里
  /** 内置组件 props */
  props?: Record<string, any>;
}

// 暴露给外部的，注释一定要写好
export type ReportTableProps = {
  /** 查询区 */
  queries?: Queries;
  /** 标签过滤区 */
  tabConfig?: {
    tabs: {
      label: string;
      value: any;
    }[];
    /** 对应 query 的 field */
    field: string;
    defaultValue?: string;
    /** 是否响应式跟随查询区数据更新，默认 true */
    responsive?: boolean;
  };
  columns?: TableColumnProps<any>[];
  /** 获取数据方法 */
  getData: (p?: QueryData) => Promise<TableData>;
  defaultQuery?: QueryData;
  actions?: TableAction[];
  /** action 列 props */
  actionColumnProps?: TableColumnProps<any>;
  /** 列表全局操作区 */
  globalActions?: GlobalAction[];
  /** 异步创建全局共享上下文 */
  createContext?: () => Promise<Record<string, any>>;
  /** 全局共享上下文 */
  context?: Record<string, any>;
  /** 操作全局共享上下文 */
  setContext?: (newContext: Record<string, any>) => void;
} & TableProps &
  LifeCycles;
/** 内部 Table 的 Props */
export type InnerReportTableProps = ReportTableProps & {
  tableData: any[];
  tableLoading: boolean;
  totalCount: number;
  globalActionElement: JSX.Element;
};

export enum StatusEnum {
  Initial = 'initial',
  Loading = 'loading',
  Resolved = 'resolve',
  Error = 'error',
}

// todo 这个改一下位置
/** ReportTable 控制器 */
export type Manager = {
  /** 设置 query 不触发组件更新 */
  setQuery: (p: QueryData) => void;
  /** 获取当前 query 值 */
  getQuery: () => QueryData;
  /** 更新组件 */
  refresh: () => void;
  /** 重置 query */
  reset: () => void;
  getDefaultQuery: () => QueryData;
  /** 状态 */
  status: StatusEnum;
  /**
   * @private 只在内部调用
   * @deprecated 只在内部调用
   */
  pluginManager: HookManager;
};
