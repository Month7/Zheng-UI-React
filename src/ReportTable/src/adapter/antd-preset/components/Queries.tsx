import React, { memo, useCallback } from "react";
import { Button, Form } from "antd";
import { Manager, Queries } from "../types";
import { useForm } from "antd/es/form/Form";

/** 查询区组件 */
export const QueriesComponent = memo((props: {
  queries: Queries,
  manager: Manager,
}) => {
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
    <Form
      initialValues={manager.getDefaultQuery()}
      form={form}
      name="query"
      onValuesChange={(_, v) => manager.setQuery(v)}
    >
      {queries.map(query => (
        <Form.Item key={query.field} label={query.label} name={query.field}>
          {query.component}
        </Form.Item>
      ))}
      <Form.Item>
        <Button type="primary" style={{ marginRight: '20px' }} onClick={onSubmit}>查询</Button>
        <Button onClick={onReset}>重置</Button>
      </Form.Item>
    </Form>
  )
});