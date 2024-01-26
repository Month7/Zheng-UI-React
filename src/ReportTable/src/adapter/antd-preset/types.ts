import { TableColumnProps, TableProps } from 'antd';

export type QueryItem = {
  defaultValue?: any | (() => any);
  field: string;
  label: React.ReactNode;
  props?: any;
  // todo 后续支持
  component: any;
}

/** 查询区组件设置 */
export type Queries = QueryItem[]

export type QueryData = Record<string, any>;

export type TableData = {
  list: any[];
  totalCount: number;
}

export type ReportTableProps = {
  queries?: Queries;
  columns?: TableColumnProps<any>[];
  getData: (p?: QueryData) => Promise<TableData>;
  defaultQuery?: QueryData;
} & TableProps;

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
}