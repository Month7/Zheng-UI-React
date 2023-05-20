/* eslint-disable react/button-has-type */
import React, { useMemo, type FC } from 'react';
import classNames from 'classnames';
import './index.less';

const prefixCls = 'z-btn';

type ButtonHTMLType = React.ButtonHTMLAttributes<HTMLButtonElement>['type']

type ButtonTypes = 'default' | 'primary' | 'warning' | 'success' | 'danger';
type SizeTypes = 'md' | 'sm';


interface IProps {
  type?: ButtonTypes;
  children?: React.ReactNode;
  htmlType?: ButtonHTMLType;
  size?: SizeTypes;
}

const Button: FC<IProps> = (props: IProps) => {
  const { children, type = 'default', htmlType = 'button', size = 'md' } = props;
  const classes = useMemo(() => classNames(prefixCls, `${prefixCls}-type-${type}`, `${prefixCls}-size-${size}`), [type, size])
  return <button type={htmlType} data-testid="button" className={classes}>{children}</button>;
};

export default Button;
