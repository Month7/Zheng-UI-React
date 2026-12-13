import {
  RefObject,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { createFixedLayout, createMeasuredLayout } from './layouts';

/** 预渲染行数 */
const OVERSCAN = 5;

/** 行的唯一标识：字符串或数字 */
export type RowKey = string | number;

/**
 * 虚拟列表的可视窗口计算，同时支持定高和不定高：
 * - 定高（传 rowHeight）：走纯算术布局，不测量、不建数组
 * - 不定高（不传 rowHeight）：渲染后测量真实高度并回填，走前缀和 + 二分布局
 */
export const useVirtualWindow = <T>(
  items: T[],
  height: number,
  /** 行的唯一标识，测量缓存按它存高度 */
  getKey: (item: T) => RowKey,
  /** 定高模式的行高；不定高模式传 undefined */
  rowHeight: number | undefined,
  /** 不定高模式对未测量行的估算高度；定高模式不使用 */
  estimateHeight: number,
  inner: RefObject<HTMLDivElement | null>,
) => {
  const [scrollTop, setScrollTop] = useState(0);
  /** 已测量的真实高度：行 key → 像素高。按 key 存，列表增删/排序后缓存不会错位 */
  const [measured, setMeasured] = useState<Map<RowKey, number>>(
    () => new Map(),
  );
  /** 每行参与计算的高度：定高不需要（返回空数组）；不定高时测过用真实值，没测过用估算值 */
  const heights = useMemo(() => {
    if (rowHeight !== undefined) {
      return [];
    }
    return items.map((item) => measured.get(getKey(item)) ?? estimateHeight);
  }, [rowHeight, estimateHeight, measured, items, getKey]);
  /** 按模式选择布局策略：定高 O(1) 算术，不定高 O(n) 前缀和 + O(log n) 二分 */
  const layout = useMemo(() => {
    if (rowHeight !== undefined) {
      return createFixedLayout(items.length, rowHeight);
    }
    return createMeasuredLayout(heights);
  }, [rowHeight, items.length, heights]);
  /** 滚动回调：只需更新 scrollTop，切片范围和偏移全部由它派生 */
  const handleScrollTop = useCallback((e: Event) => {
    const newScrollTop = (e.target as HTMLElement).scrollTop;
    setScrollTop(newScrollTop);
  }, []);
  /** 切片起点：所在行向上扩 OVERSCAN，顶部夹到 0 */
  const startIndex = useMemo(() => {
    return Math.max(0, layout.startRow(scrollTop) - OVERSCAN);
  }, [layout, scrollTop]);
  /** 切片终点：视口底边向下扩 OVERSCAN，尾部夹到 n */
  const endIndex = useMemo(() => {
    return Math.min(
      items.length,
      layout.endIndex(scrollTop, height) + OVERSCAN,
    );
  }, [layout, items.length, scrollTop, height]);
  /** 实际渲染的行 */
  const visibleRows = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex],
  );
  /** 切片每行的 key：测量回填和组件渲染共用同一份，避免两处各算一次产生错位 */
  const visibleKeys = useMemo(
    () => visibleRows.map(getKey),
    [visibleRows, getKey],
  );
  /** 测量回路（仅不定高）：DOM 提交后、浏览器绘制前，读出未测行的真实高度并回填。
   * 定高模式下高度已知，第一行就直接返回，不做任何测量。 */
  useLayoutEffect(() => {
    if (rowHeight !== undefined || !inner.current) {
      return;
    }
    const children = Array.from(inner.current.children);
    children.forEach((item, index) => {
      // 第 index 个 DOM 节点 ↔ 切片第 index 行：高度问 DOM，身份问数据
      const key = visibleKeys[index];
      if (measured.has(key)) {
        return;
      }
      const realHeight = item.getBoundingClientRect().height;
      setMeasured((prev) => {
        const temp = new Map(prev);
        temp.set(key, realHeight);
        return temp;
      });
    });
  }, [rowHeight, inner, measured, visibleKeys]);
  return {
    startIndex,
    innerTransform: layout.offsetOf(startIndex),
    totalHeight: layout.totalHeight,
    handleScrollTop,
    visibleRows,
    visibleKeys,
    measured,
  };
};
