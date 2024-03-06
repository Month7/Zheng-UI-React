import { createContext, useContext } from 'react';
import { Manager, StatusEnum } from '../adapter/antd-preset/types';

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
