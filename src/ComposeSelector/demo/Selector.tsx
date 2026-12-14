import { Select } from 'antd';
import React from 'react';

// 受控单选 Select：value / onChange 由 ComposeSelector 传入
const Selector: React.FC<any> = (props: any) => (
  <Select
    {...props}
    style={{ width: 160 }}
    placeholder="请选择"
    options={[
      { value: 'jack', label: 'Jack' },
      { value: 'lucy', label: 'Lucy' },
      { value: 'yiminghe', label: 'Yiminghe' },
      { value: 'disabled', label: 'Disabled', disabled: true },
    ]}
  />
);

export default Selector;
