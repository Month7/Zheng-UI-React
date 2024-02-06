import React, { useMemo } from 'react';
import { Manager, ReportTableProps } from './types';
import { useCreateManager } from '../../core/manager';
import { TableComponent } from './components/Table';
import { getDefaultQuery } from '../../core/utils/getDefaultQuery';
import { ManagerContext } from '../../core';

export const useReportTable = (props: ReportTableProps): [Manager, JSX.Element] => {
  const { getData, defaultQuery = {}, actions } = props;
  const { manager, tableData, tableLoading, totalCount } = useCreateManager({
    getData,
    defaultQuery: getDefaultQuery(defaultQuery)
  });
  const ReportTable = useMemo(() => {
    return (
      <ManagerContext.Provider value={manager}>
        <TableComponent
          {...props}
          totalCount={totalCount}
          tableData={tableData}
          tableLoading={tableLoading}
          actions={actions}
        />
      </ManagerContext.Provider>
    )
  }, [manager, props, tableData, tableLoading, totalCount, actions]);
  return [manager as Manager, ReportTable];
};