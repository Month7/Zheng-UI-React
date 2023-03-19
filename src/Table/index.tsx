import React, { type FC } from 'react';
interface IProps {
  type?: string;
  children?: any;
}

const Button: FC<IProps> = (props: IProps) => {
  const { children } = props;
  return <div>{children}</div>;
};

export default Button;
