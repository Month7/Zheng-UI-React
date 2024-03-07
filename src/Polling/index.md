<!-- # 轮询管理器

支持两种模式

* 发起间隔模式（以发起时刻 + 设置间隔时间 interval 作为下一次自动发起时间）
* 响应延时模式（以响应时刻 + 设置延时时间 delay 作为下一次自动发起时间） -->

# useRequest

## 基础使用

<code src="../hooks/useRequest/demo/basic.tsx"></code>

## 自动请求

<code src="../hooks/useRequest/demo/auto.tsx"></code>

## 轮询

通过 `pollingInterval` 设置大于 0 的轮询间隔开始轮询，通过 `cancel` 方法停止轮询，通过 `run` 方法重启轮询。

<code src="../hooks/useRequest/demo/polling.tsx"></code>
