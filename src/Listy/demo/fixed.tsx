import React from 'react';
import { Listy } from 'zheng-ui-react';

interface User {
  id: number;
  name: string;
}

/** 直接生成 10 万条数据，全量渲染会明显卡顿 */
const items: User[] = Array.from({ length: 100000 }, (_, i) => ({
  id: i,
  name: `用户 ${i}`,
}));

export default () => (
  <div style={{ width: 320 }}>
    <Listy
      height={300}
      items={items}
      rowKey={(item) => item.id}
      rowHeight={32}
      renderItem={(item) => <span>{item.name}</span>}
    />
  </div>
);
