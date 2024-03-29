import { useCallback, useEffect, useState } from 'react';
import { QueryData, ReportTableProps } from '../adapter/antd-preset/types';
import { useManagerContext } from './contextProvider';

export const useTab = (props: ReportTableProps['tabConfig']) => {
  const { tabs, field, defaultValue, responsive = true } = props!;
  const manager = useManagerContext();
  // 无默认值传入时，取第一项为默认值
  const [activeId, setActiveId] = useState(defaultValue || tabs?.[0]?.value);
  const onTabChange = useCallback(
    (newValue: any) => {
      setActiveId(newValue);
      manager.setQuery({
        ...manager.getQuery,
        [field]: newValue,
      });
      manager.refresh();
    },
    [setActiveId, field, manager],
  );
  const onQueryChange = useCallback(
    (newQuery: QueryData) => {
      if (!responsive) {
        return;
      }
      const newData = newQuery[field];
      setActiveId(newData);
    },
    [field, responsive],
  );
  useEffect(() => {
    manager.pluginManager.registerPlugin('onQueryValuesChange', onQueryChange);
    return () => {
      manager.pluginManager.unRegisterPlugin(
        'onQueryValuesChange',
        onQueryChange,
      );
    };
  }, [onQueryChange, manager.pluginManager]);
  return [activeId, onTabChange] as const;
};
