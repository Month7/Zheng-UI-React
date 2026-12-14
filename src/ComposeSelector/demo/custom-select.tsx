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

type LogKey = 'onValueChange' | 'onChange';

// width / selectProps 自定义，以及 onValueChange 与 onChange 的回调顺序
export default () => {
  const [logs, setLogs] = useState<Partial<Record<LogKey, string>>>({});
  const record = (key: LogKey) => (v: ComposeSelectorValue) =>
    setLogs((prev) => ({ ...prev, [key]: JSON.stringify(v) }));

  return (
    <Space direction="vertical" size="middle">
      <ComposeSelector
        components={components}
        width="220px"
        selectProps={{ placeholder: '请选择类型', allowClear: true }}
        onValueChange={record('onValueChange')}
        onChange={record('onChange')}
      />
      <ComposeSelector
        components={components}
        selectProps={{ placeholder: '已禁用', disabled: true }}
      />
      <Typography.Text type="secondary">
        onValueChange：{logs.onValueChange ?? '-'}
      </Typography.Text>
      <Typography.Text type="secondary">
        onChange：{logs.onChange ?? '-'}
      </Typography.Text>
    </Space>
  );
};
