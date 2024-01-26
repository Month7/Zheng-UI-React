import React, { useMemo } from 'react';
import { Manager, ReportTableProps } from './types';
import { useCreateManager } from '../../core/manager';
import { TableComponent } from './components/Table';
import { cloneDeep } from 'lodash';

export const useReportTable = (props: ReportTableProps): [Manager, JSX.Element] => {
  const { getData, defaultQuery = {} } = props;
  const { manager, tableData, tableLoading } = useCreateManager({
    getData,
    defaultQuery: cloneDeep(defaultQuery)
  });
  const ReportTable = useMemo(() => {
    return <TableComponent {...props} manager={manager} tableData={tableData} tableLoading={tableLoading} />
  }, [manager, props, tableData, tableLoading]);
  return [manager as Manager, ReportTable];
};