import React from 'react';
import { Listy } from 'zheng-ui-react';

interface Article {
  id: number;
  title: string;
  content: string;
}

/** 线性同余伪随机，固定种子保证每次刷新数据一致 */
let seed = 42;
const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

/** 每行 1~5 句话，行高由文本换行自然撑开，数据里不带高度 */
const items: Article[] = Array.from({ length: 1000 }, (_, i) => ({
  id: i,
  title: `文章 ${i}`,
  content: Array.from(
    { length: 1 + Math.floor(rand() * 5) },
    () => '虚拟滚动只渲染可视区域内的行',
  ).join('，'),
}));

export default () => (
  <div style={{ width: 320 }}>
    <Listy
      height={300}
      items={items}
      rowKey={(item) => item.id}
      estimateHeight={40}
      renderItem={(item) => (
        <>
          <div style={{ fontWeight: 500 }}>{item.title}</div>
          <div>{item.content}</div>
        </>
      )}
    />
  </div>
);
