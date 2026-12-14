import { Space, Typography } from 'antd';
import React, { useState } from 'react';
import { ComposeSelector } from 'zheng-ui-react';
import { InputX } from 'zheng-ui-react/demo/InputX';
import { ComposeSelectorValue } from '../types';
import Selector from './Selector';

const components = [
  {
    label: 'Input',
    type: 'input',
    component: (p: any) => <InputX {...p} />,
  },
  {
    label: 'Select',
    type: 'select',
    component: (p: any) => <Selector {...p} />,
  },
];

// 非受控用法：不传 value，状态由组件内部维护，只在需要结果时用 onChange 取
export default () => {
  const [result, setResult] = useState<ComposeSelectorValue>();
  return (
    <Space direction="vertical" size="middle">
      <ComposeSelector
        components={components}
        selectProps={{ placeholder: '请先选择类型' }}
        onChange={setResult}
      />
      <Typography.Text type="secondary">
        最近一次 onChange：{JSON.stringify(result)}
      </Typography.Text>
    </Space>
  );
};
