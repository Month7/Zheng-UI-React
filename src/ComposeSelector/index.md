---
nav:
  title: 组件
---

# ComposeSelector

组合选择器：左侧选择「类型」，右侧渲染该类型对应的受控组件（Input / Select / Cascader 等），两者用 `Space.Compact` 拼成一体，对外抛出 `{ type, value }`。

## 何时使用

- 同一个字段有多种取值方式（手输、下拉单选、下拉多选、级联选择等），需要先选方式再填值。
- 需要把「方式 + 值」作为一个整体对外抛出，而不是分别管理两个字段。

## 代码演示

### 受控用法

外部通过 `value` 控制当前类型；切换类型时右侧组件的值会被重置为 `undefined`。

<code src="./demo/basic.tsx"></code>

### 非受控用法

不传 `value`，状态由组件内部维护，只在需要结果时用 `onChange` 取。初始未选类型时右侧不渲染任何组件，建议给 `selectProps` 设置 `placeholder`。

<code src="./demo/uncontrolled.tsx"></code>

### 自定义宽度与左侧选择器

`width` 控制左侧类型选择器的宽度，`selectProps` 透传给左侧 antd `Select`；`onValueChange` 先于 `onChange` 触发。

<code src="./demo/custom-select.tsx"></code>

## API

| 参数          | 说明                                                  | 类型                                                         | 默认值    |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------------ | --------- |
| components    | 可选类型列表                                          | `ComposeComponentItem[]`                                     | -         |
| value         | 当前值（受控）                                        | `{ type?: string \| number; value?: any }`                   | -         |
| width         | 左侧类型选择器宽度                                    | `string`                                                     | `'150px'` |
| selectProps   | 透传给左侧 antd `Select`（不含 `value` / `onChange`） | `Omit<ComponentProps<typeof Select>, 'value' \| 'onChange'>` | -         |
| onValueChange | 值变化回调，先于 `onChange` 触发                      | `(value: ComposeSelectorValue) => void`                      | -         |
| onChange      | 值变化回调                                            | `(value: ComposeSelectorValue) => void`                      | -         |

### ComposeComponentItem

| 字段      | 说明                                              | 类型                                                                  |
| --------- | ------------------------------------------------- | --------------------------------------------------------------------- |
| label     | 左侧下拉中展示的名称                              | `string`                                                              |
| type      | 类型唯一标识                                      | `string \| number`                                                    |
| component | 该类型对应的受控组件，需接收 `value` / `onChange` | `React.FunctionComponent<{ value: any; onChange: (v: any) => void }>` |

## FAQ

### 切换类型后右侧的值为什么被清空？

切换 `type` 时组件会把 `value` 重置为 `undefined`，避免上一个类型的值残留在下一个类型里。

### 未选择类型时右侧为什么是空的？

`components` 中找不到匹配 `type` 的项时，右侧渲染为 `null`。受控用法请传入初始 `value.type`；非受控用法请用 `selectProps.placeholder` 提示用户先选类型。

### 为什么右侧组件必须是受控组件？

组件通过 `value` / `onChange` 接管右侧组件的值，`defaultValue` 这类非受控写法不会同步到最终结果里。
