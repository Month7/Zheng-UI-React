import React, { useCallback, useState } from 'react';
import { useReportTable, Button } from 'zheng-ui-react';
import { delay } from './util';
import { Queries } from '../src/adapter/antd-preset/types';
import { Input } from 'antd';

const dataSource = [
  {
    key: '1',
    name: '胡彦斌',
    age: 32,
    address: '西湖区湖底公园1号',
  },
  {
    key: '2',
    name: '胡彦祖',
    age: 42,
    address: '西湖区湖底公园1号',
  },
];

const dataSource2 = [
  {
    key: '1',
    name: '改变了',
    age: 32,
    address: '西湖区湖底公园1号',
  },
  {
    key: '2',
    name: '改变了',
    age: 42,
    address: '西湖区湖底公园1号',
  },
];

const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '年龄',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: '住址',
    dataIndex: 'address',
    key: 'address',
  },
];

const queries: Queries = [
  {
    label: '姓名',
    component: <Input />,
    field: 'name'
  },
  {
    label: 'ID',
    component: <Input />,
    field: 'id'
  }
];

export default () => {
  const [currentQuery, setCurrentQuery] = useState<Record<string, any>>({});
  const getData = useCallback(async (query: any) => {
    console.log('getData run', query);
    await delay(1000);
    const list = Math.random() > 0.5 ? dataSource : dataSource2;
    return {
      list,
      totalCount: list.length
    }
  }, []);
  const [manager, Table] = useReportTable({
    queries,
    getData,
    columns,
    defaultData: {
      name: 'defaultName'
    }
  });

  const getQuery = () => {
    setCurrentQuery(manager.getQuery());
  };
  return (
    <>
      {Table}
      <Button onClick={() => getQuery()}>获取Query</Button>
      <div>
        当前 query
      </div>
      {Object.keys(currentQuery).map(_ => (
        <>
          <div>key: {_}</div>
          <div>value: {currentQuery[_]}</div>
        </>
      ))}
    </>
  )
}