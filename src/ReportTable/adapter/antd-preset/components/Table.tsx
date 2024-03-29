import { Table, TablePaginationConfig } from 'antd';
import React, { memo, useCallback } from 'react';
import { QueriesComponent } from './Queries';
// todo 配置路径别名
import { useMounted } from 'zheng-ui-react/hooks/useMounted';
import { DEFAULT_PAGE, useManagerContext, usePagination } from '../../../core';
import { InnerReportTableProps } from '../types';
import { useColumns } from '../useColumns';
import { TabsComponent } from './Tabs';

export const TableComponent: React.FC<InnerReportTableProps> = memo((props) => {
  const {
    columns: _columns,
    queries,
    tableData,
    tableLoading,
    totalCount,
    actions,
    actionColumnProps,
    globalActionElement,
    onInit,
    tabConfig,
    ...extraProps
  } = props;
  const manager = useManagerContext();
  const [columns] = useColumns({
    _columns,
    actions,
    manager,
    actionColumnProps,
    ...extraProps,
  });
  const { paginationManager } = usePagination(manager);
  const onPaginationChange = useCallback(
    (pagination: TablePaginationConfig) => {
      paginationManager.setCurrentPage(pagination.current || DEFAULT_PAGE);
    },
    [paginationManager],
  );
  useMounted(() => {
    onInit?.();
  });
  return (
    <>
      {queries?.length && <QueriesComponent queries={queries} />}
      {tabConfig && <TabsComponent {...tabConfig} />}
      {globalActionElement}
      <Table
        {...extraProps}
        pagination={{ current: manager.getQuery().page, total: totalCount }}
        onChange={onPaginationChange}
        loading={tableLoading}
        columns={columns}
        dataSource={tableData}
      />
    </>
  );
});
