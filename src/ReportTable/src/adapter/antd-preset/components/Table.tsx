import React, { memo, useCallback } from 'react';
import { Table, TablePaginationConfig } from 'antd';
import { QueriesComponent } from './Queries';
// todo 配置路径别名
import { usePagination, DEFAULT_PAGE, useManagerContext } from '../../../core';

export const TableComponent = memo((props: any) => {
  const { columns, queries, tableData, tableLoading, totalCount, ...extraProps } = props;
  const manager = useManagerContext();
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