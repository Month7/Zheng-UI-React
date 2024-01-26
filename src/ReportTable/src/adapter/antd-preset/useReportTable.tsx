import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Table, TableProps } from 'antd';
import { Manager, QueryData, ReportTableProps } from './types';
import { useCreateManager } from '../../core/manager';
import { useQuery } from '../../core';
import { QueriesComponent } from './components/Queries';
import { TableComponent } from './components/Table';
import { cloneDeep } from 'lodash';

export const useReportTable = (props: ReportTableProps): [Manager, JSX.Element] => {
  const { getData, defaultData = {} } = props;
  const { manager, tableData, tableLoading } = useCreateManager({
    getData,
    defaultData: cloneDeep(defaultData)
  });
  const ReportTable = useMemo(() => {
    return <TableComponent {...props} manager={manager} tableData={tableData} tableLoading={tableLoading} />
  }, [manager, props, tableData, tableLoading]);
  return [manager as Manager, ReportTable];
};