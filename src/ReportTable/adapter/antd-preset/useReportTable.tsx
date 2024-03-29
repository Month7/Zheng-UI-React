import React, { useMemo } from 'react';
import { ManagerContext, ReportTableContext } from '../../core';
import { useCreateManager } from '../../core/manager';
import { getDefaultQuery } from '../../core/utils/getDefaultQuery';
import { TableComponent } from './components/Table';
import { Manager, ReportTableProps } from './types';
import { useGlobalActions } from './useGlobalActions';

export const useReportTable = (
  props: ReportTableProps,
): [Manager, JSX.Element] => {
  const {
    getData,
    defaultQuery = {},
    actions,
    globalActions,
    onQueryValuesChange,
    beforeActionCallBack,
    beforeRequest,
    context = {},
  } = props;
  // todo 收敛 useCreateManager 入参
  const { manager, tableData, tableLoading, totalCount } = useCreateManager({
    getData,
    defaultQuery: getDefaultQuery(defaultQuery),
    onQueryValuesChange,
    beforeRequest,
    beforeActionCallBack,
  });
  const [globalActionElement] = useGlobalActions(globalActions || [], {
    list: tableData,
    totalCount,
  });
  const ReportTable = useMemo(() => {
    return (
      <ReportTableContext.Provider value={context}>
        <ManagerContext.Provider value={manager}>
          <TableComponent
            {...props}
            totalCount={totalCount}
            tableData={tableData}
            tableLoading={tableLoading}
            actions={actions}
            globalActionElement={globalActionElement}
          />
        </ManagerContext.Provider>
      </ReportTableContext.Provider>
    );
  }, [
    manager,
    props,
    tableData,
    tableLoading,
    totalCount,
    actions,
    globalActionElement,
    context,
  ]);
  return [manager as Manager, ReportTable] as const;
};
