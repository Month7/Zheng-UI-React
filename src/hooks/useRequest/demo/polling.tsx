import { Button } from 'antd';
import dayjs from 'dayjs';
import Mock from 'mockjs';
import React, { useState } from 'react';
import { useRequest } from '..';

function generateName(): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    console.log('请求进行中');
    setTimeout(() => {
      const name = Mock.mock('@name');
      resolve(name);
    }, 1000);
  });
}

export default () => {
  const [pollingFlag, setPollingFlag] = useState(false);
  const [lists, setLists] = useState<any[]>([]);
  const { run, data, cancel } = useRequest(
    async () => {
      const resp = await generateName();
      setLists((old) => [
        ...old,
        {
          data: resp,
          time: dayjs().format('hh:mm:ss'),
        },
      ]);
      return resp;
    },
    {
      pollingInterval: 1000,
    },
  );
  const toggle = () => {
    if (pollingFlag) {
      setPollingFlag(false);
      cancel();
    } else {
      setPollingFlag(true);
      run();
    }
  };
  return (
    <>
      <Button type="primary" onClick={toggle}>
        {pollingFlag ? '停止轮询' : '开始轮询'}
      </Button>
      <div>currentData: {data}</div>
      {lists.map((resp) => (
        <div key={resp.data}>
          data: {resp.data} time: {resp.time}
        </div>
      ))}
    </>
  );
};
