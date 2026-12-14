import { Radio, Space, Typography } from 'antd';
import React, { useState } from 'react';
import { ComposeSelector } from 'zheng-ui-react';
import { InputX } from 'zheng-ui-react/demo/InputX';
import { ComposeSelectorValue } from '../types';
import Cascader from './Casader';
import Selector from './Selector';
import Selector2 from './Selector2';

enum ComponentType {
  CascaderComponent = 1,
  SelectorComponent = 2,
  InputComponent = 3,
  SelectorComponent2 = 4,
}

const components = [
  {
    label: 'Cascader',
    type: ComponentType.CascaderComponent,
    component: (p: any) => <Cascader {...p} />,
  },
  {
    label: 'Input',
    type: ComponentType.InputComponent,
    component: (p: any) => <InputX {...p} />,
  },
  {
    label: 'Select',
    type: ComponentType.SelectorComponent,
    component: (p: any) => <Selector {...p} />,
  },
  {
    label: 'Select 多选',
    type: ComponentType.SelectorComponent2,
    component: (p: any) => <Selector2 {...p} />,
  },
];

// 受控用法：外部用 value 控制当前类型，切换类型时右侧的值会被重置
export default () => {
  const [value, setValue] = useState<ComposeSelectorValue>({
    type: ComponentType.CascaderComponent,
    value: undefined,
  });
  return (
    <Space direction="vertical" size="middle">
      <Radio.Group
        value={value?.type}
        onChange={(e) => setValue({ type: e.target.value })}
      >
        {components.map((_) => (
          <Radio key={_.type} value={_.type}>
            {_.label}
          </Radio>
        ))}
      </Radio.Group>
      <ComposeSelector
        components={components}
        value={value}
        onValueChange={setValue}
      />
      <Typography.Text type="secondary">
        当前值：{JSON.stringify(value)}
      </Typography.Text>
    </Space>
  );
};
