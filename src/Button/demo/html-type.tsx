import { message, Space } from 'antd';
import React from 'react';
import { Button } from 'zheng-ui-react';

// htmlType 决定原生 button 的 type；onClick 接收原生鼠标事件
export default () => (
  <Space wrap>
    <Button
      htmlType="submit"
      onClick={(e) => message.info(`submit: ${e.currentTarget.type}`)}
    >
      submit
    </Button>
    <Button
      htmlType="reset"
      onClick={(e) => message.info(`reset: ${e.currentTarget.type}`)}
    >
      reset
    </Button>
    <Button
      type="primary"
      htmlType="button"
      onClick={(e) => message.info(`button: ${e.currentTarget.type}`)}
    >
      button
    </Button>
  </Space>
);
