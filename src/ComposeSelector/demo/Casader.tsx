import { Cascader } from 'antd';
import React from 'react';

interface Option {
  value: string;
  label: string;
  children?: Option[];
}

const options: Option[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];

interface Props {
  value?: string[];
  onChange?: (value: string[]) => void;
}

// 受控 Cascader：value / onChange 由 ComposeSelector 传入
const CascaderX: React.FC<Props> = ({ value, onChange }) => (
  <Cascader
    value={value}
    options={options}
    onChange={(v) => onChange?.(v as string[])}
    placeholder="请选择"
    style={{ width: 200 }}
  />
);

export default CascaderX;
