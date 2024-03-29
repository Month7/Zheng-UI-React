import React, { memo, useCallback } from 'react';
import { useTab } from 'zheng-ui-react/ReportTable/core/tab';
import { ReportTableProps } from '../types';
import styles from './index.module.less';

export const TabsComponent = memo((props: ReportTableProps['tabConfig']) => {
  const { tabs } = props!;
  const [activeId, onTabChange] = useTab(props!);
  const tabItemClassName = useCallback(
    (id: any) => {
      if (id === activeId) {
        return styles['tab-item-active'];
      }
      return '';
    },
    [activeId],
  );
  return (
    <div className={styles['table-tabs-container']}>
      {tabs.map((_) => (
        <div
          key={_.value}
          onClick={() => onTabChange(_.value)}
          className={`${styles['tab-item']} ${tabItemClassName(_.value)}`}
        >
          {_.label}
        </div>
      ))}
    </div>
  );
});
