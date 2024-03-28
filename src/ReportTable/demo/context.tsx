import { Input, InputNumber, Select } from 'antd';
import React, { useCallback, useState } from 'react';
import { Button, ComposeSelector, useReportTable } from 'zheng-ui-react';
import { InputX } from '../../demo/InputX';
import {
  GlobalAction,
  Queries,
  ReportTableProps,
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

const authCodes = [
  {
    value: 'edit',
    label: '编辑权限',
  },
  {
    value: 'view',
    label: '查看权限',
  },
  {
    value: 'admin',
    label: '超管权限',
  },
];

const hasAuth = (currentAuth: string, targetAuth: string) => {
  if (currentAuth === 'admin') {
    return true;
  }
  if (currentAuth === targetAuth) {
    return true;
  }
  if (targetAuth === 'view' && currentAuth === 'edit') {
    return true;
  }
  return false;
};

const actions: TableAction[] = [
  {
    name: '查看',
    onClick: async (recordText, recordData) => {
      console.log('onClick 回调', {
        recordText,
        recordData,
      });
    },
    rowProps: {
      authCode: 'view',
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
    // component: CustomAction,
    rowProps: {
      authCode: 'edit',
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
    component: (data) => <div>列表项数量 {data.totalCount}</div>,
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
  const [currentAuthCode, setAuthCode] = useState('');
  const getData = useCallback(async (query: any) => {
    return getDataSource(query);
  }, []);
  const beforeActionCallBack: ReportTableProps['beforeActionCallBack'] = (
    _recordText,
    _recordData,
    _context,
    rowProps,
  ) => {
    const { authCode } = rowProps;
    if (!hasAuth(currentAuthCode, authCode)) {
      alert('无权限操作');
    }
    return true;
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, Table] = useReportTable({
    queries,
    getData,
    columns,
    actions,
    globalActions,
    context: {
      authCode: 'admin',
    },
    beforeActionCallBack,
  });
  return (
    <>
      <div style={{ marginBottom: '10px' }}>
        选择当前角色权限，然后点击 Action 查看对应行为
      </div>
      当前角色权限
      <Select
        onChange={(v) => setAuthCode(v)}
        style={{ width: '150px', marginBottom: '20px', marginLeft: '10px' }}
        options={authCodes}
      ></Select>
      {Table}
    </>
  );
};
