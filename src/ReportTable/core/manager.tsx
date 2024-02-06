import { useMemo } from 'react';
import {
  Manager,
  QueryData,
  ReportTableProps,
} from '../adapter/antd-preset/types';
import { useQuery } from './query';
import { useService } from './service';

type createManagerOptions = {
  getData: ReportTableProps['getData'];
  defaultQuery: QueryData;
};

/** 创建 manager 实例 */
export const useCreateManager = (options: createManagerOptions) => {
  const { getData, defaultQuery } = options;
  const [queryInstance] = useQuery(defaultQuery);
  const {
    getTableData,
    tableData,
    loading: tableLoading,
    totalCount,
  } = useService({ getData, defaultQuery });
  const manager = useMemo<Manager>(() => {
    return {
      setQuery: (p: QueryData) => queryInstance.saveQuery(p),
      getQuery: () => {
        return queryInstance.getQuery() || {};
      },
      refresh: () => {
        const newQuery = queryInstance.getQuery();
        queryInstance.setQuery(newQuery);
        getTableData(newQuery);
      },
      reset: () => {
        queryInstance.resetQuery();
        const newQuery = queryInstance.getQuery();
        getTableData(newQuery);
      },
      getDefaultQuery: () => defaultQuery,
    };
  }, [queryInstance, getTableData, defaultQuery]);
  return { manager, tableData, tableLoading, totalCount };
};
