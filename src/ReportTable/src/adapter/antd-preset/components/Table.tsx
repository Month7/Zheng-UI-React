import React, { memo, useCallback } from 'react';
import { Table, TablePaginationConfig } from 'antd';
import { QueriesComponent } from './Queries';
// todo 配置路径别名
import { usePagination, DEFAULT_PAGE, useManagerContext } from '../../../core';
import { InnerReportTableProps } from '../types';
import { useColumns } from '../useColumns';

export const TableComponent = memo((props: InnerReportTableProps) => {
  const { 
    columns: _columns,
    queries,
    tableData,
    tableLoading,
    totalCount,
    actions,
    actionColumnProps,
    ...extraProps
  } = props;
  const manager = useManagerContext();
  const [columns] = useColumns({
    _columns,
    actions,
    manager,
    actionColumnProps
  })
  const {
    paginationManager
  } = usePagination(manager);
  const onPaginationChange = useCallback((pagination: TablePaginationConfig) => {
    paginationManager.setCurrentPage(pagination.current || DEFAULT_PAGE);
  }, [paginationManager]);
  return (
    <>
      {queries?.length && (
        <QueriesComponent queries={queries} manager={manager} />
      )}
      <Table {...extraProps} pagination={{ current: manager.getQuery().page, total: totalCount }} onChange={onPaginationChange} loading={tableLoading} columns={columns} dataSource={tableData} />
    </>
  )
});