import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Manager,
  QueryData,
  ReportTableProps,
  StatusEnum,
} from '../adapter/antd-preset/types';
import { useHookManager } from './hookManager';
import { useQuery } from './query';
import { useService } from './service';
import { LifeCycles } from './types';

type createManagerOptions = {
  getData: ReportTableProps['getData'];
  defaultQuery: QueryData;
} & LifeCycles;

/** 创建 manager 实例 */
export const useCreateManager = (options: createManagerOptions) => {
  const {
    getData: _getData,
    defaultQuery,
    onQueryValuesChange,
    beforeRequest,
  } = options;
  const [pluginManager] = useHookManager();
  const onQueryValuesChangeImpl = (v: QueryData) => {
    pluginManager.triggerPlugin('onQueryValuesChange', v);
  };
  const [status, setStatus] = useState(StatusEnum.Initial);
  const [queryInstance] = useQuery(defaultQuery, onQueryValuesChangeImpl);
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
        // todo reset 时，是否重置 page
        queryInstance.resetQuery();
        const newQuery = queryInstance.getQuery();
        getTableData(newQuery);
      },
      getDefaultQuery: () => defaultQuery,
      data: {
        list: tableData,
        totalCount,
      },
      status,
      pluginManager,
    };
  }, [
    queryInstance,
    getTableData,
    defaultQuery,
    status,
    tableData,
    totalCount,
    pluginManager,
  ]);
  // 注册额外的内部 hook
  useEffect(() => {
    pluginManager.registerPlugin('onQueryValuesChange', onQueryValuesChange);
    return () => {
      pluginManager.unRegisterPlugin(
        'onQueryValuesChange',
        onQueryValuesChange,
      );
    };
  }, [onQueryValuesChange, pluginManager]);

  return { manager, tableData, tableLoading, totalCount };
};
