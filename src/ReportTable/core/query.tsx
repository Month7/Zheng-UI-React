// 管理 queryState
import { useCallback, useMemo, useRef, useState } from 'react';
import { QueryData, ReportTableProps } from '../adapter/antd-preset/types';

/** 获取 query 实例 */
export const useQuery = (
  defaultQuery: QueryData,
  onQueryValuesChange?: ReportTableProps['onQueryValuesChange'],
) => {
  const [queryData, setQueryInfo] = useState<QueryData>(defaultQuery);
  const queryDataRef = useRef<QueryData>(queryData);
  const saveQuery = useCallback(
    (newQuery: QueryData) => {
      queryDataRef.current = {
        ...queryDataRef.current,
        ...newQuery,
      };
      onQueryValuesChange?.(queryDataRef.current);
    },
    [onQueryValuesChange],
  );
  /** 更新 queryData 刷新组件 */
  const setQuery = useCallback(
    (newQuery: QueryData) => {
      setQueryInfo((oldQuery: QueryData) => {
        return {
          ...oldQuery,
          ...newQuery,
        };
      });
      saveQuery(newQuery);
    },
    [setQueryInfo, saveQuery],
  );
  const getQuery = useCallback(() => queryDataRef.current, [queryDataRef]);
  const resetQuery = useCallback(() => {
    queryDataRef.current = defaultQuery;
    setQueryInfo(defaultQuery);
  }, [defaultQuery]);
  const queryInstance = useMemo(
    () => ({
      /** 更新 queryData 刷新组件 */
      setQuery,
      getQuery,
      /** 更新 queryData 不刷新组件 */
      saveQuery,
      resetQuery,
    }),
    [setQuery, getQuery, saveQuery, resetQuery],
  );
  return [queryInstance, queryData] as const;
};
