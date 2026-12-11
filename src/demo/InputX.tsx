import { Input } from 'antd';
import React, { ChangeEventHandler } from 'react';
interface Props {
  value?: any;
  onChange?: (value: any) => void;
}

export const InputX = (props: Props) => {
  const { value, onChange } = props;
  const onChangeX: ChangeEventHandler<any> = (e) => {
    onChange?.(e.target.value);
  };
  return <Input onChange={onChangeX} value={value} />;
};
