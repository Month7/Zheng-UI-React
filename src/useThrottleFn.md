# useThrottleFn

## 下降沿触发

频繁调用 run，但只会每隔 1000ms 后执行一次相关函数。

<code src="./hooks/useThrottleFn/demo/basic.tsx"></code>

## 上升沿触发

频繁调用 run，但只会每隔 1000ms 前执行一次相关函数。

<code src="./hooks/useThrottleFn/demo/leading.tsx"></code>

## 上升沿与下降沿均触发

频繁调用 run，每隔 1000ms 前后执行一次相关函数。

<code src="./hooks/useThrottleFn/demo/both.tsx"></code>

## 取消功能

调用 cancel 取消调用

<code src="./hooks/useThrottleFn/demo/cancel.tsx"></code>
