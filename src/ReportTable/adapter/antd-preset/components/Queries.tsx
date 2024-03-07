import { Button, Form } from 'antd';
import { useForm } from 'antd/es/form/Form';
import React, { memo, useCallback } from 'react';
import { Manager, Queries } from '../types';
import styles from './index.module.less';

/** 查询区组件 */
export const QueriesComponent = memo<{
  queries: Queries;
  manager: Manager;
}>((props) => {
  const { queries, manager } = props;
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
          <Form.Item key={query.field} label={query.label} name={query.field}>
            {query.component}
          </Form.Item>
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
