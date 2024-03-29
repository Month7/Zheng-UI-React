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
    async (
      onClick: TableAction['onClick'],
      recordText: any,
      recordData: any,
      rowProps: Record<string, any>,
    ) => {
      const prevent = beforeActionCallBack?.(
        recordText,
        recordData,
        context,
        rowProps,
      );
      manager.pluginManager.triggerPlugin(
        'beforeActionCallBack',
        recordText,
        recordData,
        context,
        rowProps,
      );
      if (prevent) {
        return;
      }
      const needRefresh = await onClick(recordText, recordData, rowProps);
      if (needRefresh) {
        manager.refresh();
      }
    },
    [manager, context, beforeActionCallBack],
  );
  const getActionName = useCallback(
    (name: TableAction['name'], recordText: any, recordData: any) => {
      if (isFunction(name)) {
        return name(recordText, recordData);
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
              render: (recordText, recordData) => {
                const actionDoms = actions?.map((action) => {
                  const nameX = getActionName(
                    action.name,
                    recordText,
                    recordData,
                  );
                  if (!nameX) {
                    return null;
                  }
                  const { onClick, component, rowProps = {} } = action;
                  if (component) {
                    const Component = component;
                    return (
                      <Component
                        onClick={() =>
                          clickHandler(
                            onClick,
                            recordText,
                            recordData,
                            rowProps,
                          )
                        }
                        key={nameX}
                        {...rowProps}
                      >
                        {nameX}
                      </Component>
                    );
                  }
                  return (
                    <Link
                      style={{ margin: '0 5px', whiteSpace: 'nowrap' }}
                      onClick={() =>
                        clickHandler(onClick, recordText, recordData, rowProps)
                      }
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
