import { createContext, useContext } from 'react';
import { Manager, StatusEnum } from '../adapter/antd-preset/types';
import { ReportContext } from './types';

export const ManagerContext = createContext<Manager>({
  setQuery: () => {},
  getQuery: () => ({
    list: [],
    totalCount: 0,
  }),
  refresh: () => {},
  reset: () => {},
  getDefaultQuery: () => ({}),
  status: StatusEnum.Initial,
});

export const useManagerContext = () => useContext(ManagerContext);

/** 组件全局共享上下文 */
export const ReportTableContext = createContext<ReportContext>({});
export const useReportTableContext = () => useContext(ReportTableContext);
