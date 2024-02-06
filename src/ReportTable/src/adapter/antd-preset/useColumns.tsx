import React, { useCallback, useMemo } from 'react';
import { Manager, ReportTableProps } from './types';
import { Button, TableColumnProps } from 'antd';
/** get columns */
export const useColumns = ({
  _columns,
  actions,
  manager
}: {
  _columns: ReportTableProps['columns'],
  actions: ReportTableProps['actions'],
  manager: Manager
}) => {
  const clickHandler = useCallback(async (onClick: any, row: any, rowInfo: any) => {
    const needRefresh = await onClick(row, rowInfo);
    if (needRefresh) {
      manager.refresh();
    }
  }, [manager]);
  // todo 处理这里的 TableColumnProps 泛型
  const columns = useMemo(() => {
    return [..._columns || [], ...(actions?.length ? [{
      title: 'Action',
      key: 'action',
      render: (row, rowInfo) => (
        <div style={{ display: 'flex' }}>
          {actions?.map((action) => (
            <Button onClick={() => clickHandler(action.onClick, row, rowInfo)} type="link" key={action.name}>{action.name}</Button>
          ))}
        </div>
      )
    } as TableColumnProps<any>] : [])]
  }, [_columns, actions, clickHandler])
  return [columns as TableColumnProps<any>[]];
}