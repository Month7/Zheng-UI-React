import { Space } from 'antd';
import React from 'react';
import { Button } from 'zheng-ui-react';

// 五种按钮类型：default / primary / danger / warning / success
export default () => (
  <Space wrap>
    <Button type="default">Default</Button>
    <Button type="primary">Primary</Button>
    <Button type="danger">Danger</Button>
    <Button type="warning">Warning</Button>
    <Button type="success">Success</Button>
  </Space>
);
