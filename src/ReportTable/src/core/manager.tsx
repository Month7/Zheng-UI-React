import { useMemo } from "react"
import { useQuery } from "./query";
import { Manager, QueryData, ReportTableProps } from "../adapter/antd-preset/types";
import { useService } from "./service";

type createManagerOptions = {
  getData: ReportTableProps['getData']
  defaultData: QueryData;
}

/** 创建 manager 实例 */
export const useCreateManager = (options: createManagerOptions) => {
  const { getData, defaultData } = options;
  const [queryInstance] = useQuery(defaultData);
  const { getTableData, tableData, loading: tableLoading } = useService({ getData, defaultData });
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
      }
    }
  }, [queryInstance, getTableData]);
  return { manager, tableData, tableLoading };
}