import { useCallback, useMemo, useState } from 'react';
import {
  Manager,
  QueryData,
  ReportTableProps,
  StatusEnum,
} from '../adapter/antd-preset/types';
import { useQuery } from './query';
import { useService } from './service';

type createManagerOptions = {
  getData: ReportTableProps['getData'];
  defaultQuery: QueryData;
  onQueryValuesChange?: ReportTableProps['onQueryValuesChange'];
  beforeRequest?: ReportTableProps['beforeRequest'];
};

/** 创建 manager 实例 */
export const useCreateManager = (options: createManagerOptions) => {
  const {
    getData: _getData,
    defaultQuery,
    onQueryValuesChange,
    beforeRequest,
  } = options;
  const [status, setStatus] = useState(StatusEnum.Initial);
  const [queryInstance] = useQuery(defaultQuery, onQueryValuesChange);
  const getData = useCallback(
    async (query?: QueryData) => {
      try {
        setStatus(StatusEnum.Loading);
        const resp = await _getData(query);
        setStatus(StatusEnum.Resolved);
        return resp;
      } catch (error) {
        setStatus(StatusEnum.Error);
        return {
          list: [],
          totalCount: 0,
        };
      }
    },
    [_getData],
  );
  const {
    getTableData,
    tableData,
    loading: tableLoading,
    totalCount,
  } = useService({ getData, defaultQuery, beforeRequest });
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
      status,
    };
  }, [queryInstance, getTableData, defaultQuery, status]);
  return { manager, tableData, tableLoading, totalCount };
};
