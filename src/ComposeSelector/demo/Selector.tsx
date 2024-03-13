import { Select } from 'antd';
import React from 'react';

const App: React.FC = (props: any) => (
  <Select
    {...props}
    style={{ width: 120 }}
    options={[
      { value: 'jack', label: 'Jack' },
      { value: 'lucy', label: 'Lucy' },
      { value: 'Yiminghe', label: 'yiminghe' },
      { value: 'disabled', label: 'Disabled', disabled: true },
    ]}
  />
);

export default App;
