import { Button, Form } from 'antd';
import { useForm } from 'antd/es/form/Form';
import React, { memo, ReactNode, useCallback } from 'react';
import { useManagerContext } from '../../../core';
import { Queries, QueryItem } from '../types';
import styles from './index.module.less';

/** 查询区组件 */
export const QueriesComponent = memo<{
  queries: Queries;
}>((props) => {
  const manager = useManagerContext();
  const { queries } = props;
  const [form] = useForm();
  const onSubmit = useCallback(() => {
    const formData = form.getFieldsValue();
    if (formData) {
      manager.setQuery(formData);
      manager.refresh();
    }
  }, [manager, form]);
  const onReset = useCallback(() => {
    form.resetFields();
    manager.reset();
  }, [form, manager]);

  const QueryComponent = (query: QueryItem) => {
    const { component: Component } = query;
    if (typeof Component === 'function') {
      return (
        <Form.Item
          key={query.field}
          label={query.label}
          name={query.field}
          className={styles['query-item']}
        >
          <Component />
        </Form.Item>
      );
    }
    return (
      <Form.Item
        className={styles['query-item']}
        key={query.field}
        label={query.label}
        name={query.field}
      >
        {Component as ReactNode}
      </Form.Item>
    );
  };

  return (
    <div className={styles['queries-container']}>
      <Form
        initialValues={manager.getDefaultQuery()}
        form={form}
        name="query"
        onValuesChange={(_, v) => {
          manager.setQuery(v);
        }}
        layout="inline"
      >
        {queries.map((query) => (
          <>{QueryComponent(query)}</>
        ))}
      </Form>
      <div className={styles['buttons']}>
        <Button
          type="primary"
          style={{ marginBottom: '10px' }}
          onClick={onSubmit}
        >
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </div>
    </div>
  );
});
