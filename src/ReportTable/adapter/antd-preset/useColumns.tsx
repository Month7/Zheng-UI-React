import { TableColumnProps } from 'antd';
import Link from 'antd/es/typography/Link';
import { isFunction } from 'lodash';
import React, { useCallback, useMemo } from 'react';
import { Manager, ReportTableProps, TableAction } from './types';
/** get columns */
export const useColumns = ({
  _columns,
  actions,
  manager,
  actionColumnProps = {},
  beforeActionCallBack,
  context = {},
}: {
  _columns: ReportTableProps['columns'];
  actions: ReportTableProps['actions'];
  manager: Manager;
  actionColumnProps?: ReportTableProps['actionColumnProps'];
} & Pick<ReportTableProps, 'beforeActionCallBack' | 'context'>) => {
  const clickHandler = useCallback(
    async (onClick: TableAction['onClick'], row: any, rowInfo: any) => {
      beforeActionCallBack?.(row, rowInfo, context);
      const needRefresh = await onClick(row, rowInfo);
      if (needRefresh) {
        manager.refresh();
      }
    },
    [manager, beforeActionCallBack, context],
  );
  const getActionName = useCallback(
    (name: TableAction['name'], row: any, rowInfo: any) => {
      if (isFunction(name)) {
        return name(row, rowInfo);
      }
      return name;
    },
    [],
  );
  // todo 处理这里的 TableColumnProps 泛型
  const columns = useMemo(() => {
    return [
      ...(_columns || []),
      ...(actions?.length
        ? [
            {
              title: 'Action',
              key: 'action',
              render: (row, rowInfo) => {
                const actionDoms = actions?.map((action) => {
                  const nameX = getActionName(action.name, row, rowInfo);
                  if (!nameX) {
                    return null;
                  }
                  return (
                    <Link
                      style={{ margin: '0 5px', whiteSpace: 'nowrap' }}
                      onClick={() => clickHandler(action.onClick, row, rowInfo)}
                      key={nameX}
                    >
                      {nameX}
                    </Link>
                  );
                });
                return (
                  <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                    {actionDoms}
                  </div>
                );
              },
              ...actionColumnProps,
            } as TableColumnProps<any>,
          ]
        : []),
    ];
  }, [_columns, actions, clickHandler, getActionName, actionColumnProps]);
  return [columns as TableColumnProps<any>[]];
};
