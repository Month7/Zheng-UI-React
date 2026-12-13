---
nav:
  title: 组件
---

# Listy

虚拟滚动列表：只渲染可视窗口附近的行，容器高度固定。行高支持定高与不定高两种模式，十万条数据下 DOM 节点始终维持在十几条，滚动时每次只做十几条节点的 diff。

## 何时使用

- 数据量在上千条以上，全量渲染会有明显卡顿
- 容器高度固定（弹窗、下拉面板、侧边栏、日志/消息流）
- 行高一致时用 `rowHeight`；行高由内容决定（多行文本、图文混排）时用 `estimateHeight`

## 定高

行高一致时传 `rowHeight`，行号与像素之间是乘除法，O(1)，不测量、不分配高度数组。

<code src="./demo/fixed.tsx"></code>

## 不定高（估算 + 测量回填）

行高未知时传 `estimateHeight`：未测量的行按估算值参与计算，渲染后在浏览器绘制前测量真实高度回填，重算前缀和后再渲染。

总高 = 已测行的真实高度 + 未测行的估算高度，越往下滚测得越多，滚动条长度会随之修正，这是本方案的固有现象；估算越准，变化越小。

<code src="./demo/estimate.tsx"></code>

## API

| 属性           | 说明                                                           | 类型                                    | 默认值 |
| -------------- | -------------------------------------------------------------- | --------------------------------------- | ------ |
| height         | 滚动容器高度，单位 px，必填                                    | `number`                                | -      |
| items          | 数据源，必填                                                   | `T[]`                                   | -      |
| rowKey         | 行的唯一标识，测量缓存按它存高度，必填                         | `(item: T) => string \| number`         | -      |
| renderItem     | 行渲染函数，`index` 是数据中的绝对下标                         | `(item: T, index: number) => ReactNode` | -      |
| rowHeight      | 定高模式的行高，单位 px，与 `estimateHeight` 二选一            | `number`                                | -      |
| estimateHeight | 不定高模式对未测量行的估算高度，单位 px，与 `rowHeight` 二选一 | `number`                                | -      |
| className      | 外层滚动容器的类名                                             | `string`                                | -      |

> `rowHeight` 与 `estimateHeight` 由可辨识联合类型约束互斥：传 `rowHeight` 就是定高模式，传 `estimateHeight` 就是不定高模式，不需要额外的 `mode` 参数。

## 两种模式对比

|                 | 传 `rowHeight`（定高） | 传 `estimateHeight`（不定高）  |
| --------------- | ---------------------- | ------------------------------ |
| 行号 ↔ 像素     | 乘除法，O(1)           | 前缀和 + 二分，O(log n)        |
| 是否测量        | 不需要                 | 渲染后测量回填                 |
| 额外内存        | 无                     | 前缀和数组 + 已测高度缓存      |
| 滚动条长度      | 恒定                   | 随测量修正，估算越准越稳定     |
| 列表增删 / 排序 | 无影响                 | 高度按 `rowKey` 缓存，不会错位 |

定高模式省下的开销按收益排序：不做测量那一轮重渲染、不调用会强制浏览器布局的 `getBoundingClientRect()`、不分配高度数组；查找从 O(log n) 变 O(1) 的收益最小。

## 实现原理

### DOM 结构

```
.z-listy                    固定高度，overflow-y: auto，滚动容器
  └─ .z-listy-placeholder   height = 总高，撑出「假」总高度，让滚动条真实
       └─ .z-listy-inner    translateY(切片起点行的顶边)，把切片钉到当前滚动位置
            └─ 可视区的十几条 item
```

### 核心链路

```
scrollTop ──→ start = 所在行（跨在顶边的行也要画）
              end   = 视口底边所在行 + 1（跨在底边的行也要画）
              slice(start, end) 渲染
```

- placeholder 撑高：内容只有十几条时滚动容器撑不起大 scrollTop，必须用占位元素造出总高度
- translateY 对齐：inner 必须跟随切片起点行的顶边平移，否则内容坐标（跟 start 走的 slice）和物理坐标（DOM 位置）错开，可见行会原地换血闪烁
- 取整方向：start 向下、end 向上，两头都往「多渲染」偏，宁可多画一条不让边缘露白
- overscan：快速滚动时 React 重渲染落后于合成器滚动，切片两头各多渲染 5 条作为缓冲（`OVERSCAN = 5`）

### 不定高的前缀和 + 二分

```
prefix[i] = h[0] + h[1] + … + h[i]     // 第 i 行的底边位置，长度 n
第 k 行占据 [prefix[k-1], prefix[k])     // prefix[-1] 视为 0
总高 = prefix[n-1]
```

前缀和严格递增，所以「像素位置 → 行号」可以二分得到：

| 用途             | 公式                                               | 二分写法（闭区间 `while (left <= right)`）      |
| ---------------- | -------------------------------------------------- | ----------------------------------------------- |
| start（所在行）  | 最小 i 使 `prefix[i] > scrollTop`                  | `prefix[mid] <= scrollTop` 收左界，返回 `left`  |
| end（右开）      | 最小 j 使 `prefix[j] >= scrollTop + 视口高`，再 +1 | `prefix[mid] >= target` 收右界，返回 `left + 1` |
| translateY       | `start === 0 ? 0 : prefix[start - 1]`              | -                                               |
| placeholder 高度 | `prefix[n - 1]`                                    | -                                               |

### 高度未知时的测量回路

```
heights[i] = measured.get(行 key) ?? estimateHeight   // 测过用真实值，没测过用估算值
1. scrollTop 变 → 切片 [start, end) 渲染
2. 未测行 height: auto，交给内容自然撑开
3. useLayoutEffect：读每个未测行的真实高度 → measured.set(key, h)
4. heights → 前缀和重算 → 再渲染：这些行变为固定高度
```

- 在 `useLayoutEffect` 里测量：DOM 提交后、浏览器绘制前完成回填和重渲染，用户看不到「估算高度 → 真实高度」的中间态
- 高度问 DOM，身份问数据：`inner.children` 的第 i 个节点对应切片第 i 行，高度用 `getBoundingClientRect()` 读，key 从切片数据取
- 只测一次：已测过的行直接跳过，没有新测量就不更新 state

### 定制样式时注意

- 行高由组件内联控制，不要用 CSS 覆盖行高；行内容需要额外留白时，用水平 padding
- 行内不能加垂直 padding / border：content-box 会把真实高度撑离声明值，偏差随滚动距离累计放大
- 容器不能开启浏览器滚动锚定（组件已设置 `overflow-anchor: none`），否则总高变化时浏览器会和 translateY 互相纠正
