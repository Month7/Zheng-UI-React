import classNames from 'classnames';
import React, { useEffect, useRef } from 'react';
import './index.less';
import { RowKey, useVirtualWindow } from './useVirtualWindow';

const prefixCls = 'z-listy';

/**
 * 两种模式由参数区分，类型保证互斥：
 * - 传 rowHeight：定高，走纯算术布局，不测量
 * - 传 estimateHeight：不定高，渲染后测量真实高度
 */
export type ListyProps<T> = {
  /** 滚动容器高度，单位 px */
  height: number;
  /** 数据源 */
  items: T[];
  /** 行的唯一标识，测量缓存按它存高度 */
  rowKey: (item: T) => RowKey;
  /** 行渲染：index 是数据中的绝对下标，不是切片内下标 */
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
} & ({ rowHeight: number } | { estimateHeight: number });

export const Listy = <T,>(props: ListyProps<T>) => {
  const { items, height, rowKey, renderItem, className } = props;
  const rowHeight = 'rowHeight' in props ? props.rowHeight : undefined;
  const estimateHeight = 'estimateHeight' in props ? props.estimateHeight : 0;
  const container = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const {
    visibleRows,
    visibleKeys,
    startIndex,
    innerTransform,
    handleScrollTop,
    totalHeight,
    measured,
  } = useVirtualWindow(items, height, rowKey, rowHeight, estimateHeight, inner);

  useEffect(() => {
    const el = container.current;
    if (!el) {
      return;
    }
    el.onscroll = handleScrollTop;
    return () => {
      el.onscroll = null;
    };
  }, [handleScrollTop]);

  const itemClass = classNames(
    `${prefixCls}-item`,
    rowHeight !== undefined
      ? `${prefixCls}-item-fixed`
      : `${prefixCls}-item-auto`,
  );

  return (
    <div
      className={classNames(prefixCls, className)}
      ref={container}
      style={{ height }}
    >
      {/* 占位：撑出总高，让滚动条反映全部内容 */}
      <div
        className={`${prefixCls}-placeholder`}
        style={{ height: totalHeight }}
      >
        {/* 切片容器：平移到切片起点行的顶边，钉在当前滚动位置 */}
        <div
          className={`${prefixCls}-inner`}
          ref={inner}
          style={{ transform: `translateY(${innerTransform}px)` }}
        >
          {visibleRows.map((item, index) => {
            const key = visibleKeys[index];
            return (
              <div
                className={itemClass}
                key={key}
                // 高度必须内联：前缀和算的是「账」，DOM 画的是「实」，两者要严格相等
                style={{
                  height:
                    rowHeight !== undefined
                      ? rowHeight
                      : measured.get(key) ?? 'auto',
                }}
              >
                {renderItem(item, startIndex + index)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Listy;
