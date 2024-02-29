import { Button, message } from 'antd';
import Mock from 'mockjs';
import React from 'react';
import { useRequest } from '..';

function generateName(): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const name = Mock.mock('@name');
      message.success(`请求成功，生成的 Name 是 ${name}`);
      resolve(name);
    }, 1000);
  });
}

export default () => {
  const { loading, run, data } = useRequest(generateName);
  return (
    <div>
      <Button disabled={loading} type="primary" onClick={run}>
        {loading ? 'loading' : 'send request'}
      </Button>
      <div>data: {data}</div>
    </div>
  );
};
