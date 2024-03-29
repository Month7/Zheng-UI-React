# ReportTable

## 基础使用

<code src="./demo/basic.tsx"></code>

## 全局上下文 Context

在创建组件时传入上下文 context，然后在任意生命周期获取到，从而执行一些操作。
例如，在 `context` 中传入当前用户拥有的权限，然后在 `beforeActionCallBack` 生命周期获取到，从而进行权限拦截操作。

<code src="./demo/context.tsx"></code>

<!-- ## 错误兜底页面

<code src="./demo/error.tsx"></code> -->

## API

## LifeCycles

| 生命周期方法         | 说明              | 备注 |
| -------------------- | ----------------- | ---- |
| onInit               | 组件初始化完成    |
| beforeRequest        | 发起请求前        |
| beforeActionCallBack | action 回调执行前 |
| onQueryValuesChange  | query 变化时      |
