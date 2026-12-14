import { Select } from 'antd';
import React from 'react';

// 受控多选 Select：onChange 抛出的是数组
const Selector2: React.FC<any> = (props: any) => (
  <Select
    {...props}
    mode="multiple"
    style={{ width: 220 }}
    placeholder="请选择（多选）"
    options={[
      { value: 'jack', label: 'Jack' },
      { value: 'lucy', label: 'Lucy' },
      { value: 'yiminghe', label: 'Yiminghe' },
    ]}
  />
);

export default Selector2;
