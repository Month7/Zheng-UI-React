import { useCallback, useEffect, useState } from 'react';
import { QueryData, ReportTableProps } from '../adapter/antd-preset/types';

type createServiceOptions = {
  getData: ReportTableProps['getData'];
  defaultQuery: QueryData;
};

/** 管理 tableData 的服务 */
export const useService = (options: createServiceOptions) => {
  const [tableData, setTableData] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const { getData, defaultQuery } = options;
  const getTableData = useCallback(
    async (query: any) => {
      setLoading(true);
      const resp = await getData(query);
      setTableData(resp.list);
      setTotalCount(resp.totalCount);
      setLoading(false);
    },
    [getData],
  );
  useEffect(() => {
    // init 逻辑只执行一次
    getTableData(defaultQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { tableData, loading, getTableData, totalCount };
};
