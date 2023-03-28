import React, { type FC } from 'react';
interface IProps {
  type?: string;
  children?: any;
}

const Button: FC<IProps> = (props: IProps) => {
  const { children } = props;
  return <div data-testid="button" className="z-button">{children}</div>;
};

export default Button;
