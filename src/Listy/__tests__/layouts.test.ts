import { createFixedLayout, createMeasuredLayout } from '../layouts';

describe('createFixedLayout', () => {
  const layout = createFixedLayout(1000, 32);

  it('总高 = 行数 × 行高', () => {
    expect(layout.totalHeight).toBe(32000);
  });

  it('startRow 向下取整：跨在顶边的行算所在行', () => {
    expect(layout.startRow(0)).toBe(0);
    expect(layout.startRow(31)).toBe(0);
    expect(layout.startRow(32)).toBe(1);
    expect(layout.startRow(3200)).toBe(100);
  });

  it('endIndex 向上取整：视口底边半露的行也要收进 slice', () => {
    expect(layout.endIndex(0, 300)).toBe(10); // ceil(300 / 32) = 10
    expect(layout.endIndex(0, 320)).toBe(10); // 正好整除
    expect(layout.endIndex(0, 321)).toBe(11); // 多 1px 也要多画一行
  });

  it('offsetOf 返回行的顶边，用作 translateY', () => {
    expect(layout.offsetOf(0)).toBe(0);
    expect(layout.offsetOf(95)).toBe(3040);
  });
});

describe('createMeasuredLayout', () => {
  /** 与 README 的对拍用例一致：heights = [10, 20, 40, 60] */
  const layout = createMeasuredLayout([10, 20, 40, 60]);

  it('前缀和末项即总高', () => {
    expect(layout.totalHeight).toBe(130);
  });

  it('startRow 取底边超过 scrollTop 的第一行', () => {
    expect(layout.startRow(0)).toBe(0);
    expect(layout.startRow(35)).toBe(2);
    expect(layout.startRow(10)).toBe(1); // 边界：底边正好等于 scrollTop 不算
  });

  it('endIndex 取底边盖住视口底边的行，再右开', () => {
    expect(layout.endIndex(35, 10)).toBe(3); // 视口底边 45 落在第 2 行，右开为 3
    expect(layout.endIndex(0, 10)).toBe(1);
  });

  it('offsetOf 返回切片起点行的顶边（上一行的底边）', () => {
    expect(layout.offsetOf(0)).toBe(0);
    expect(layout.offsetOf(2)).toBe(30);
  });

  it('越界时返回 n 附近的值，由调用处夹回范围', () => {
    expect(layout.startRow(130)).toBe(4);
    expect(layout.endIndex(0, 200)).toBe(5);
  });

  it('空数组正常，总高为 0', () => {
    const empty = createMeasuredLayout([]);
    expect(empty.totalHeight).toBe(0);
    expect(empty.startRow(0)).toBe(0);
  });
});
