import '@testing-library/jest-dom';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import React from 'react';
import Listy from '../index';

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

interface Row {
  id: number;
  text: string;
}

const createRows = (count: number): Row[] =>
  Array.from({ length: count }, (_, i) => ({ id: i, text: `Item ${i}` }));

/** 取根节点（.z-listy），滚动位置和事件都打在它身上 */
const getList = (container: HTMLElement) =>
  container.firstElementChild as HTMLElement;

const getItems = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('.z-listy-item'));

/** 模拟滚动：jsdom 没有布局，scrollTop 手动赋值即可，组件只读 event.target.scrollTop */
const scrollTo = (list: HTMLElement, scrollTop: number) => {
  act(() => {
    list.scrollTop = scrollTop;
    fireEvent.scroll(list);
  });
};

/** jsdom 的 getBoundingClientRect 恒返回全 0，不定高模式必须 mock 出真实高度 */
const mockRowHeight = (height: number) =>
  jest.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    height,
  } as DOMRect);

describe('Listy 定高', () => {
  const rows = createRows(1000);
  const renderFixed = () =>
    render(
      <Listy
        height={300}
        items={rows}
        rowKey={(item) => item.id}
        rowHeight={32}
        renderItem={(item) => item.text}
      />,
    );

  it('初始只渲染视口 + overscan 的行，不是全量', () => {
    const { container } = renderFixed();
    // end = ceil(300 / 32) + 5 = 15
    expect(getItems(container)).toHaveLength(15);
    expect(getItems(container)[0]).toHaveTextContent('Item 0');
  });

  it('placeholder 撑出全部内容的总高，滚动条才真实', () => {
    const { container } = renderFixed();
    expect(container.querySelector('.z-listy-placeholder')).toHaveStyle({
      height: '32000px',
    });
  });

  it('滚动后切片跟随 scrollTop，translateY 对齐切片起点行的顶边', () => {
    const { container } = renderFixed();
    scrollTo(getList(container), 3200);
    const items = getItems(container);
    // startRow = 100，向上扩 5 条 → 起点 95；end = ceil(3500 / 32) + 5 = 115
    expect(items[0]).toHaveTextContent('Item 95');
    expect(items).toHaveLength(20);
    // 切片起点行的顶边 = 95 × 32
    expect(
      container.querySelector('.z-listy-inner')?.getAttribute('style'),
    ).toContain('translateY(3040px)');
  });

  it('滚到底部时切片尾部夹回 n，不会渲染越界行', () => {
    const { container } = renderFixed();
    scrollTo(getList(container), 32000);
    const items = getItems(container);
    expect(items[items.length - 1]).toHaveTextContent('Item 999');
    expect(items.length).toBeLessThanOrEqual(1000);
  });

  it('className 与内部类名合并，CSS 覆盖行高不影响内联高度', () => {
    const { container } = render(
      <Listy
        className="custom"
        height={300}
        items={rows}
        rowKey={(item) => item.id}
        rowHeight={32}
        renderItem={(item) => item.text}
      />,
    );
    expect(getList(container)).toHaveClass('z-listy', 'custom');
    expect(getItems(container)[0].style.height).toBe('32px');
  });
});

describe('Listy 不定高', () => {
  const rows = createRows(100);
  const renderMeasured = () =>
    render(
      <Listy
        height={300}
        items={rows}
        rowKey={(item) => item.id}
        estimateHeight={40}
        renderItem={(item) => item.text}
      />,
    );

  it('渲染后测量回填：未测行从 auto 收敛为真实高度', () => {
    mockRowHeight(50);
    const { container } = renderMeasured();
    const items = getItems(container);
    // 首帧按估算 40 渲染 13 条，测量后按真实 50 收敛为 11 条
    expect(items).toHaveLength(11);
    expect(items.every((item) => item.style.height === '50px')).toBe(true);
  });

  it('总高 = 已测行的真实值 + 未测行的估算值', () => {
    mockRowHeight(50);
    const { container } = renderMeasured();
    // 13 条已测：13 × 50 + 87 × 40 = 4130
    expect(container.querySelector('.z-listy-placeholder')).toHaveStyle({
      height: '4130px',
    });
  });

  it('已测过的行不再重复测量', () => {
    const rect = mockRowHeight(50);
    const { container } = renderMeasured();
    rect.mockClear();
    // 切片仍在已测区域内，没有新行进来就不该再读布局
    scrollTo(getList(container), 100);
    expect(rect).not.toHaveBeenCalled();
  });
});
