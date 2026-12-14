import { Space } from 'antd';
import React from 'react';
import { Button } from 'zheng-ui-react';

// 块级按钮：撑满父容器宽度
export default () => (
  <Space direction="vertical" style={{ width: '100%' }}>
    <Button type="primary" block>
      Primary
    </Button>
    <Button block>Default</Button>
  </Space>
);
