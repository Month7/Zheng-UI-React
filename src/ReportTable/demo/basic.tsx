import { Input, InputNumber, Select } from 'antd';
import React, { useCallback, useState } from 'react';
import { Button, ComposeSelector, useReportTable } from 'zheng-ui-react';
import { InputX } from '../../demo/InputX';
import {
  GlobalAction,
  Queries,
  TableAction,
} from '../adapter/antd-preset/types';
import { getDataSource } from './util';

const components = [
  {
    label: 'Input1',
    type: 1,
    component: (p: any) => {
      return <InputX {...p} />;
    },
  },
  {
    label: 'Input2',
    type: 2,
    component: (p: any) => {
      return <InputX {...p} />;
    },
  },
];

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
    field: 'name',
  },
  {
    label: '年龄',
    component: <InputNumber min={0} />,
    field: 'age',
  },
  {
    label: 'ID',
    component: <Input />,
    field: 'id',
  },
  {
    label: '性别',
    component: (
      <Select
        style={{ width: 120 }}
        options={[
          {
            value: 'boy',
            label: '男',
          },
          {
            value: 'girl',
            label: '女',
          },
        ]}
      />
    ),
    field: 'gender',
  },
  {
    label: '组合选择器',
    component: (props) => {
      return <ComposeSelector components={components} {...props} />;
    },
    field: 'compose',
  },
];

const actions: TableAction[] = [
  {
    name: '查看',
    onClick: async (recordText, recordData) => {
      console.log('onClick 回调', {
        recordText,
        recordData,
      });
    },
  },
  {
    name: () => '编辑',
    onClick: async (recordText, recordData) => {
      console.log('onClick 回调', {
        recordText,
        recordData,
      });
    },
  },
  {
    name: () => '操作记录',
    onClick: async (recordText, recordData) => {
      console.log('onClick 回调', {
        recordText,
        recordData,
      });
    },
  },
];

const globalActions: GlobalAction[] = [
  {
    component: (data) => {
      console.log('globalActions re-render');
      return <div>列表项数量 {data.totalCount}</div>;
    },
    position: 'left',
  },
  {
    component: (
      <Button
        type="primary"
        onClick={() => {
          console.log('新增');
        }}
      >
        + 新增
      </Button>
    ),
  },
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
    globalActions,
    beforeRequest: () => {
      console.log('beforeRequest');
    },
    onQueryValuesChange: (newQuery) => {
      console.log('onQueryValuesChange', newQuery);
    },
    tabConfig: {
      field: 'gender',
      tabs: [
        {
          label: '全部',
          value: undefined,
        },
        {
          label: '男',
          value: 'boy',
        },
        {
          label: '女',
          value: 'girl',
        },
      ],
    },
    // defaultQuery: {
    //   name: 'Alice'
    // }
  });
  console.log('status', manager.status);
  const getQuery = () => {
    setCurrentQuery(manager.getQuery());
  };
  return (
    <>
      {Table}
      <Button onClick={() => getQuery()}>获取Query</Button>
      <div>当前 query</div>
      <pre>{JSON.stringify(currentQuery, null, 4)}</pre>
    </>
  );
};
