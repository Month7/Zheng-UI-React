import React, { memo } from 'react';
import { Table } from 'antd';
import { QueriesComponent } from './Queries';

export const TableComponent = memo((props: any) => {
  const { columns, queries, manager, tableData, tableLoading,  ...extraProps } = props;
  return (
    <>
      {queries?.length && (
        <QueriesComponent queries={queries} manager={manager} />
      )}
      <Table loading={tableLoading} columns={columns} dataSource={tableData} {...extraProps} />
    </>
  )
});