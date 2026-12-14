/* eslint-disable react/button-has-type */
import classNames from 'classnames';
import React, { useMemo, type FC } from 'react';
import './index.less';

const prefixCls = 'z-btn';

type ButtonHTMLType = React.ButtonHTMLAttributes<HTMLButtonElement>['type'];

type ButtonTypes = 'default' | 'primary' | 'warning' | 'success' | 'danger';
type SizeTypes = 'md' | 'sm';

interface IProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'type' | 'onClick'
  > {
  type?: ButtonTypes;
  children?: React.ReactNode;
  htmlType?: ButtonHTMLType;
  size?: SizeTypes;
  /** 撑满父容器宽度 */
  block?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Button: FC<IProps> = (props: IProps) => {
  const {
    children,
    type = 'default',
    htmlType = 'button',
    size = 'md',
    block = false,
    disabled,
    className,
    onClick,
    style,
    ...rest
  } = props;
  const classes = useMemo(
    () =>
      classNames(
        prefixCls,
        `${prefixCls}-type-${type}`,
        `${prefixCls}-size-${size}`,
        { [`${prefixCls}-block`]: block },
        className,
      ),
    [type, size, block, className],
  );
  return (
    <button
      {...rest}
      onClick={onClick}
      style={style}
      type={htmlType}
      disabled={disabled}
      data-testid="button"
      className={classes}
    >
      {children}
    </button>
  );
};

export default Button;
