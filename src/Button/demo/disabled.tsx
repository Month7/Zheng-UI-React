import { Space } from 'antd';
import React from 'react';
import { Button } from 'zheng-ui-react';

// 禁用态：所有类型统一置灰，不响应点击
export default () => (
  <Space wrap>
    <Button type="default" disabled>
      Default
    </Button>
    <Button type="primary" disabled>
      Primary
    </Button>
    <Button type="danger" disabled>
      Danger
    </Button>
    <Button type="warning" disabled>
      Warning
    </Button>
    <Button type="success" disabled>
      Success
    </Button>
  </Space>
);
