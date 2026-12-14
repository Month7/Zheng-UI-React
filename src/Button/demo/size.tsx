import { Space } from 'antd';
import React from 'react';
import { Button } from 'zheng-ui-react';

// 两种尺寸：md（默认，高 32px）/ sm（高 24px）
export default () => (
  <Space wrap align="center">
    <Button size="md">md 按钮</Button>
    <Button size="sm">sm 按钮</Button>
  </Space>
);
