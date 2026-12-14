---
nav:
  title: 组件
---

# Button

按钮用于触发一个即时操作。

## 何时使用

- 需要触发提交、确认、取消等即时操作时使用按钮。
- 一个操作区域通常只保留一个主按钮（`primary`），其余使用 `default`。
- 危险操作使用 `danger`，需要警示的操作使用 `warning`，通过类操作使用 `success`。

## 代码演示

### 按钮类型

按钮有五种类型：`default`、`primary`、`danger`、`warning`、`success`。

<code src="./demo/type.tsx"></code>

### 按钮尺寸

提供两种尺寸：`md`（默认，高 32px）与 `sm`（高 24px）。

<code src="./demo/size.tsx"></code>

### 禁用状态

添加 `disabled` 后按钮统一置灰，且不响应点击。

<code src="./demo/disabled.tsx"></code>

### 块级按钮

`block` 让按钮撑满父容器宽度。

<code src="./demo/block.tsx"></code>

### 原生类型

`htmlType` 对应原生 `button` 的 `type` 属性，`onClick` 接收原生鼠标事件。

<code src="./demo/html-type.tsx"></code>

## API

| 参数      | 说明                       | 类型                                                           | 默认值      |
| --------- | -------------------------- | -------------------------------------------------------------- | ----------- |
| type      | 按钮类型                   | `'default' \| 'primary' \| 'danger' \| 'warning' \| 'success'` | `'default'` |
| size      | 按钮尺寸                   | `'md' \| 'sm'`                                                 | `'md'`      |
| block     | 是否撑满父容器宽度         | `boolean`                                                      | `false`     |
| disabled  | 是否禁用                   | `boolean`                                                      | `false`     |
| htmlType  | 原生 `button` 的 `type`    | `'submit' \| 'reset' \| 'button'`                              | `'button'`  |
| onClick   | 点击回调，接收原生鼠标事件 | `(e: React.MouseEvent<HTMLButtonElement>) => void`             | -           |
| style     | 自定义行内样式             | `React.CSSProperties`                                          | -           |
| className | 自定义类名，与内置类名合并 | `string`                                                       | -           |
| children  | 按钮内容                   | `React.ReactNode`                                              | -           |

其余原生 `button` 属性（`aria-*`、`data-*`、`title`、`name` 等）通过 `...rest` 透传到按钮元素。
