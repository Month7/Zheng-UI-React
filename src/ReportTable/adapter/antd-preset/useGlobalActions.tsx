import { isFunction } from 'lodash';
import React, { ReactElement, useMemo } from 'react';
import styles from './index.module.less';
import { GlobalAction, TableData } from './types';

const handleActionItem = (item: GlobalAction, data: TableData) => {
  const { component } = item;
  if (isFunction(component)) {
    return component(data) as ReactElement;
  }
  return component;
};

export const useGlobalActions = (
  globalActions: GlobalAction[],
  tableData: TableData,
) => {
  const globalActionElement = useMemo(() => {
    if (!globalActions?.length) {
      return <></>;
    }
    const leftActions = globalActions.filter((_) => _.position === 'left');
    const rightActions = globalActions.filter((_) => _.position !== 'left');
    return (
      <div className={styles['table-global-actions']}>
        <div className={styles['left-actions']}>
          {leftActions.map((_) => handleActionItem(_, tableData))}
        </div>
        <div className={styles['right-actions']}>
          {rightActions.map((_) => handleActionItem(_, tableData))}
        </div>
      </div>
    );
  }, [globalActions, tableData]);
  return [globalActionElement];
};
