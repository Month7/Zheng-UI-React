import { Select, Space } from 'antd';
import { isEqual } from 'lodash';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { DEFAULT_WIDTH } from './const';
import { ComposeSelectorProps, ComposeSelectorValue } from './types';

const ComposeSelector = memo((props: ComposeSelectorProps) => {
  const {
    components,
    value: outerValue,
    width,
    selectProps,
    onValueChange,
  } = props;
  const [value, setValue] = useState<ComposeSelectorValue>();
  // Adjust the state while rendering 最佳实践 参考
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  // 或者采用 value = outerValue || innerValue 的方式
  if (outerValue && !isEqual(outerValue, value)) {
    setValue(outerValue);
  }
  const onValueChangeX = useCallback(
    (newValue: ComposeSelectorValue) => {
      setValue({
        ...value,
        ...newValue,
      });
      onValueChange?.({
        ...value,
        ...newValue,
      });
    },
    [onValueChange, value],
  );
  const CurrentComponent = useMemo(() => {
    const target = components.find((item) => item.type === value?.type);
    if (target) {
      return target.component;
    }
    return () => null;
  }, [components, value]);
  return (
    <Space.Compact>
      <Select
        style={{ width: width || DEFAULT_WIDTH }}
        options={components.map((_) => ({
          value: _.type,
          label: _.label,
        }))}
        value={value?.type}
        onChange={(v) =>
          onValueChangeX({ type: v as ComposeSelectorValue['type'] })
        }
        {...selectProps}
      />
      <CurrentComponent
        value={value?.value}
        onChange={(v) => onValueChangeX({ value: v })}
      />
    </Space.Compact>
  );
});

export default ComposeSelector;
