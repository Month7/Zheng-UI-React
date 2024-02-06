import React, { useCallback, useState } from 'react';
import { useReportTable, Button } from 'zheng-ui-react';
import { getDataSource } from './util';
import { Queries, TableAction } from '../src/adapter/antd-preset/types';
import { Input } from 'antd';

const columns = [
  {
    key: 'id',
    width: 100,
    title: 'ID',
    dataIndex: 'id',
  },
  {
    key: 'name',
    width: 100,
    title: 'Name',
    dataIndex: 'name',
  },
  {
    key: 'book',
    width: 400,
    title: 'Related book',
    dataIndex: 'article',
  },
  {
    key: 'serial',
    width: 100,
    title: 'Crypto',
    dataIndex: 'code',
  },
  {
    key: 'years',
    width: 100,
    title: 'Age',
    dataIndex: 'age',
  },
  {
    key: 'gender',
    width: 100,
    title: 'Gender',
    dataIndex: 'gender',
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

const actions: TableAction[] = [{
  name: '查看',
  onClick: async (row, rowInfo) => {
    console.log('onClick 回调',{
      row,
      rowInfo
    })
  },
}, {
  name: () => '编辑',
  onClick: async (row, rowInfo) => {
    console.log('onClick 回调',{
      row,
      rowInfo
    })
  },
},
{
  name: () => '操作记录',
  onClick: async (row, rowInfo) => {
    console.log('onClick 回调',{
      row,
      rowInfo
    })
  },
}
];

export default () => {
  const [currentQuery, setCurrentQuery] = useState<Record<string, any>>({});
  const getData = useCallback(async (query: any) => {
    console.log('run getData', query);
    return getDataSource(query);
  }, []);
  const [manager, Table] = useReportTable({
    queries,
    getData,
    columns,
    actions,
    // defaultQuery: {
    //   name: 'Alice'
    // }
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
      <pre>
      {JSON.stringify(currentQuery, null, 4)}
      </pre>
    </>
  )
}