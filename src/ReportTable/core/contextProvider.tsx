import { createContext, useContext } from 'react';
import { Manager } from '../adapter/antd-preset/types';

export const ManagerContext = createContext<Manager>({
  setQuery: () => {},
  getQuery: () => ({
    list: [],
    totalCount: 0,
  }),
  refresh: () => {},
  reset: () => {},
  getDefaultQuery: () => ({}),
});

export const useManagerContext = () => useContext(ManagerContext);
