import { createContext, useContext } from 'react';
import { Manager, StatusEnum } from '../adapter/antd-preset/types';
import { ReportContext } from './types';

export const ManagerContext = createContext<Manager>({
  setQuery: () => {},
  getQuery: () => ({}),
  refresh: () => {},
  reset: () => {},
  getDefaultQuery: () => ({}),
  status: StatusEnum.Initial,
  pluginManager: {
    registerPlugin: () => {},
    unRegisterPlugin: () => {},
    triggerPlugin: () => {},
  },
});

export const useManagerContext = () => useContext(ManagerContext);

/** 组件全局共享上下文 */
export const ReportTableContext = createContext<ReportContext>({});
export const useReportTableContext = () => useContext(ReportTableContext);
